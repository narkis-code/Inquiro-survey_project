
import React, { useState, useEffect } from "react";
import { Survey, Response } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { 
  Plus, Search, BarChart3, Users, Eye, Share, 
  Trash2, Copy, MoreVertical, Calendar, Zap, Lock, Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { he } from "date-fns/locale";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const statusColors = {
  draft: "bg-gray-100 text-gray-700 border-gray-200",
  active: "bg-green-100 text-green-700 border-green-200",
  closed: "bg-red-100 text-red-700 border-red-200"
};

const statusLabels = {
  draft: "טיוטה",
  active: "פעיל",
  closed: "סגור"
};

export default function MySurveys() {
  const [surveys, setSurveys] = useState([]);
  const [responses, setResponses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [updatingSurveyId, setUpdatingSurveyId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [surveysData, responsesData] = await Promise.all([
        Survey.list("-created_date"),
        Response.list()
      ]);
      setSurveys(surveysData);
      setResponses(responsesData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const getResponseCount = (surveyId) => {
    return responses.filter(r => r.survey_id === surveyId).length;
  };

  const copyShareLink = (surveyId) => {
    const shareUrl = `${window.location.origin}${createPageUrl(`TakeSurvey?id=${surveyId}`)}`;
    navigator.clipboard.writeText(shareUrl);
    // Could add a toast notification here
  };

  const handleUpdateSurveyStatus = async (surveyId, newStatus) => {
    setUpdatingSurveyId(surveyId);
    try {
      await Survey.update(surveyId, { status: newStatus });
      const updatedSurveys = await Survey.list("-created_date"); // Re-fetch to get the latest state
      setSurveys(updatedSurveys);
    } catch (error) {
      console.error(`Error updating survey status to ${newStatus}:`, error);
      alert("שגיאה בעדכון מצב הסקר.");
    } finally {
      setUpdatingSurveyId(null);
    }
  };

  const filteredSurveys = surveys.filter(survey =>
    survey.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    survey.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">הסקרים שלי</h1>
            <p className="text-gray-600">נהלו את כל הסקרים שלכם במקום אחד</p>
          </div>
          
          <Link to={createPageUrl("CreateSurvey")}>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl px-6 py-3">
              <Plus className="w-4 h-4 mr-2" />
              סקר חדש
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="relative max-w-md">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="חפש סקרים..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pr-10 text-right rounded-xl"
            />
          </div>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse border-0 shadow-lg">
                <CardHeader>
                  <div className="h-4 bg-gray-200 rounded mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded w-3/4"></div>
                </CardHeader>
                <CardContent>
                  <div className="h-8 bg-gray-100 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredSurveys.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <BarChart3 className="w-12 h-12 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {searchTerm ? "לא נמצאו סקרים" : "עדיין אין לכם סקרים"}
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm ? "נסו לחפש במילים אחרות" : "התחילו ביצירת הסקר הראשון שלכם"}
            </p>
            {!searchTerm && (
              <Link to={createPageUrl("CreateSurvey")}>
                <Button className="bg-purple-600 hover:bg-purple-700 rounded-xl px-8 py-3">
                  <Plus className="w-4 h-4 mr-2" />
                  יצירת סקר ראשון
                </Button>
              </Link>
            )}
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredSurveys.map((survey, index) => (
                <motion.div
                  key={survey.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className="card-hover"
                >
                  <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm overflow-hidden">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between mb-2">
                        <Badge className={`${statusColors[survey.status]} border text-xs`}>
                          {statusLabels[survey.status]}
                        </Badge>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8" disabled={updatingSurveyId === survey.id}>
                              {updatingSurveyId === survey.id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                <MoreVertical className="w-4 h-4" />
                              )}
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => copyShareLink(survey.id)}>
                              <Copy className="w-4 h-4 mr-2" />
                              העתק קישור
                            </DropdownMenuItem>
                            {survey.status !== 'active' && (
                              <DropdownMenuItem onClick={() => handleUpdateSurveyStatus(survey.id, 'active')}>
                                <Zap className="w-4 h-4 mr-2" />
                                הפעל סקר
                              </DropdownMenuItem>
                            )}
                            {survey.status === 'active' && (
                              <DropdownMenuItem onClick={() => handleUpdateSurveyStatus(survey.id, 'closed')}>
                                <Lock className="w-4 h-4 mr-2" />
                                סגור סקר
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="w-4 h-4 mr-2" />
                              מחק סקר
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <CardTitle className="text-lg text-right leading-tight">
                        {survey.title}
                      </CardTitle>
                      <p className="text-sm text-gray-600 text-right line-clamp-2">
                        {survey.description || "אין תיאור"}
                      </p>
                    </CardHeader>
                    
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{getResponseCount(survey.id)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{format(new Date(survey.created_date), "d/M", { locale: he })}</span>
                        </div>
                        <div className="text-xs">
                          {survey.questions?.length || 0} שאלות
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Link to={createPageUrl(`TakeSurvey?id=${survey.id}`)} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full rounded-lg hover:bg-blue-50">
                            <Eye className="w-4 h-4 ml-1" />
                            צפייה
                          </Button>
                        </Link>
                        <Link to={createPageUrl(`SurveyResults?id=${survey.id}`)} className="flex-1">
                          <Button variant="outline" size="sm" className="w-full rounded-lg hover:bg-green-50">
                            <BarChart3 className="w-4 h-4 ml-1" />
                            תוצאות
                          </Button>
                        </Link>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => copyShareLink(survey.id)}
                          className="rounded-lg hover:bg-purple-50"
                        >
                          <Share className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
