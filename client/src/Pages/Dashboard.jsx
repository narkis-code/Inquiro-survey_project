import React, { useState, useEffect } from "react";
import { Survey, Response } from "@/entities/all";
import { User } from "@/entities/User";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, BarChart3, Users, Eye, Zap } from "lucide-react";
import { motion } from "framer-motion";

import StatsCard from "../components/dashboard/StatsCard";
import RecentSurveys from "../components/dashboard/RecentSurveys";
import QuickActions from "../components/dashboard/QuickActions";

export default function Dashboard() {
  const [surveys, setSurveys] = useState([]);
  const [responses, setResponses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [authError, setAuthError] = useState(false);

  useEffect(() => {
    checkAuthAndLoadData();
  }, []);

  const checkAuthAndLoadData = async () => {
    setIsLoading(true);
    setAuthError(false);
    
    try {
      // בדיקת אימות תחילה
      const currentUser = await User.me();
      setUser(currentUser);
      
      // רק אם המשתמש מחובר - טען נתונים
      await loadData();
    } catch (error) {
      console.error("Authentication error:", error);
      setAuthError(true);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const loadData = async () => {
    try {
      const [surveysData, responsesData] = await Promise.all([
        Survey.list("-created_date"),
        Response.list("-created_date")
      ]);
      setSurveys(surveysData);
      setResponses(responsesData);
    } catch (error) {
      console.error("Error loading data:", error);
      // אם השגיאה היא בגלל אימות - הפנה לעמוד הבית
      if (error.message && error.message.includes("logged in")) {
        setAuthError(true);
      }
    }
  };

  // אם יש שגיאת אימות - הצג הודעה
  if (authError || !user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 flex items-center justify-center p-6">
        <div className="max-w-md mx-auto text-center">
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">נדרשת התחברות</h2>
              <p className="text-gray-600 mb-6">
                כדי לגשת לדף הבקרה, יש להתחבר תחילה למערכת.
              </p>
              <Link to={createPageUrl("HomePage")}>
                <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                  חזרה לעמוד הכניסה
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const activeSurveys = surveys.filter(s => s.status === 'active').length;
  const totalResponses = responses.length;
  const avgResponsesPerSurvey = surveys.length > 0 ? (totalResponses / surveys.length).toFixed(1) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6"
        >
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              ברוכים הבאים ל-SurveyMaster
            </h1>
            <p className="text-lg text-gray-600">
              שלום {user?.full_name || 'משתמש'}, צרו וניהלו סקרים בקלות עם ממשק מתקדם ותובנות עמוקות
            </p>
          </div>
          <Link to={createPageUrl("CreateSurvey")}>
            <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <Plus className="w-5 h-5 mr-2" />
              יצירת סקר חדש
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatsCard
            title="סך הכל סקרים"
            value={surveys.length}
            icon={BarChart3}
            color="blue"
            trend={`+${surveys.filter(s => {
              const oneWeekAgo = new Date();
              oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
              return new Date(s.created_date) > oneWeekAgo;
            }).length} השבוע`}
          />
          <StatsCard
            title="סקרים פעילים"
            value={activeSurveys}
            icon={Zap}
            color="green"
            trend={`${Math.round((activeSurveys / (surveys.length || 1)) * 100)}% מהסקרים`}
          />
          <StatsCard
            title="סך התגובות"
            value={totalResponses}
            icon={Users}
            color="purple"
            trend={`ממוצע ${avgResponsesPerSurvey} לסקר`}
          />
          <StatsCard
            title="צפיות השבוע"
            value={Math.floor(Math.random() * 500) + 200}
            icon={Eye}
            color="orange"
            trend="+15% מהשבוע הקודם"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <RecentSurveys surveys={surveys} responses={responses} isLoading={isLoading} />
          </div>
          <div>
            <QuickActions />
          </div>
        </div>
      </div>
    </div>
  );
}