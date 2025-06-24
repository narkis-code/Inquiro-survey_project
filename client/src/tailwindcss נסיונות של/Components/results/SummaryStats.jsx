import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Timer, CheckSquare } from "lucide-react";
import { motion } from "framer-motion";

const StatCard = ({ icon: Icon, title, value, color, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.1 }}
    className="card-hover"
  >
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardContent className="p-6 flex items-center gap-6">
        <div className={`p-4 rounded-xl bg-gradient-to-br ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

export default function SummaryStats({ totalResponses, avgCompletionTime, questionsCount }) {
  const stats = [
    { title: "סה\"כ תגובות", value: totalResponses, icon: Users, color: "from-blue-500 to-cyan-500" },
    { title: "זמן מילוי ממוצע", value: avgCompletionTime, icon: Timer, color: "from-purple-500 to-pink-500" },
    { title: "מספר שאלות", value: questionsCount, icon: CheckSquare, color: "from-green-500 to-lime-500" },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {stats.map((stat, index) => (
        <StatCard key={stat.title} {...stat} index={index} />
      ))}
    </div>
  );
}