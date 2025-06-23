import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
// import { createPageUrl } from "@/utils";
import { Plus, ClipboardList, Share, BarChart3, Zap } from "lucide-react";
import { motion } from "framer-motion";

const actions = [
  {
    title: "יצירת סקר חדש",
    description: "צרו סקר חדש במהירות ובקלות",
    icon: Plus,
    link: "CreateSurvey",
    color: "from-purple-500 to-blue-500"
  },
  {
    title: "הסקרים שלי",
    description: "נהלו את כל הסקרים שלכם",
    icon: ClipboardList,
    link: "MySurveys",
    color: "from-green-500 to-teal-500"
  },
  {
    title: "תבניות מהירות",
    description: "התחילו עם תבניות מוכנות",
    icon: Zap,
    link: "Templates",
    color: "from-orange-500 to-red-500"
  }
];

export default function QuickActions() {
  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader className="border-b border-gray-100 p-4 sm:p-6">
        <CardTitle className="text-lg sm:text-xl font-bold text-right">פעולות מהירות</CardTitle>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <div className="space-y-3 sm:space-y-4">
          {actions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={createPageUrl(action.link)}>
                <Button
                  variant="outline"
                  className="w-full p-3 sm:p-4 h-auto text-right hover:shadow-lg transition-all duration-300 border-gray-200 hover:border-transparent hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50"
                >
                  <div className="flex items-center justify-between w-full gap-3">
                    <div className="text-right flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1 text-sm sm:text-base leading-tight">
                        {action.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                        {action.description}
                      </p>
                    </div>
                    <div className={`p-2 sm:p-3 rounded-xl bg-gradient-to-r ${action.color} flex-shrink-0`}>
                      <action.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                  </div>
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl">
          <h3 className="font-semibold text-gray-900 mb-2 text-right text-sm sm:text-base">💡 טיפ מהיר</h3>
          <p className="text-xs sm:text-sm text-gray-700 text-right leading-relaxed">
            השתמשו בשאלות מגוונות כמו בחירה מרובה, דירוג וטקסט חופשי כדי לקבל תובנות מעמיקות יותר
          </p>
        </div>
      </CardContent>
    </Card>
  );
}