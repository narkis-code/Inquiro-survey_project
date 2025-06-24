import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const colorVariants = {
  blue: {
    bg: "from-blue-500 to-blue-600",
    icon: "text-blue-600",
    accent: "bg-blue-100"
  },
  green: {
    bg: "from-green-500 to-green-600",
    icon: "text-green-600",
    accent: "bg-green-100"
  },
  purple: {
    bg: "from-purple-500 to-purple-600",
    icon: "text-purple-600",
    accent: "bg-purple-100"
  },
  orange: {
    bg: "from-orange-500 to-orange-600",
    icon: "text-orange-600",
    accent: "bg-orange-100"
  }
};

export default function StatsCard({ title, value, icon: Icon, color, trend }) {
  const colors = colorVariants[color];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-xl ${colors.accent}`}>
              <Icon className={`w-6 h-6 ${colors.icon}`} />
            </div>
            <div className={`w-16 h-16 bg-gradient-to-br ${colors.bg} rounded-full opacity-10 absolute top-0 right-0 transform translate-x-4 -translate-y-4`} />
          </div>
          
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {trend && (
              <p className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full inline-block">
                {trend}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}