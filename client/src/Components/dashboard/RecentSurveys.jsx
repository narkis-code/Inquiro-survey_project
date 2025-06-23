import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Eye, Users, BarChart3, Share, Edit } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { he } from "date-fns/locale";

const statusColors = {
  draft: "bg-gray-100 text-gray-700",
  active: "bg-green-100 text-green-700",
  closed: "bg-red-100 text-red-700"
};

const statusLabels = {
  draft: "טיוטה",
  active: "פעיל",
  closed: "סגור"
};

export default function RecentSurveys({ surveys = [], responses = [], isLoading }) {
  const getResponseCount = (surveyId) => {
    return responses.filter(r => r.survey_id === surveyId).length;
  };

  return (
    <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
      <CardHeader className="border-b border-gray-100 p-6">
        <CardTitle className="text-xl font-bold text-right flex items-center justify-between">
          <span>הסקרים האחרונים</span>
          <BarChart3 className="w-5 h-5 text-purple-600" />
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-100 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : surveys.length === 0 ? (
          <div className="text-center py-12">
            <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">עדיין אין סקרים</h3>
            <p className="text-gray-500 mb-4">התחילו ביצירת הסקר הראשון שלכם</p>
            <Link to={createPageUrl("CreateSurvey")}>
              <Button className="bg-purple-600 hover:bg-purple-700">
                יצירת סקר חדש
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {surveys.slice(0, 5).map((survey, index) => (
                <motion.div
                  key={survey.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-right mb-1">
                        {survey.title}
                      </h3>
                      <p className="text-sm text-gray-600 text-right">
                        {survey.description || "אין תיאור"}
                      </p>
                    </div>
                    <Badge className={`${statusColors[survey.status]} border-0 mr-3`}>
                      {statusLabels[survey.status]}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{getResponseCount(survey.id)} תגובות</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>נוצר: {format(new Date(survey.created_date), "d MMM", { locale: he })}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Link to={createPageUrl(`TakeSurvey?id=${survey.id}`)}>
                        <Button variant="outline" size="sm" className="hover:bg-blue-50">
                          <Eye className="w-4 h-4 ml-1" />
                          צפייה
                        </Button>
                      </Link>
                      <Link to={createPageUrl(`SurveyResults?id=${survey.id}`)}>
                        <Button variant="outline" size="sm" className="hover:bg-green-50">
                          <BarChart3 className="w-4 h-4 ml-1" />
                          תוצאות
                        </Button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {surveys.length > 5 && (
              <div className="text-center pt-4">
                <Link to={createPageUrl("MySurveys")}>
                  <Button variant="outline">
                    צפייה בכל הסקרים
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}