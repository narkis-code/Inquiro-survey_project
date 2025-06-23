import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { BarChart3, LogIn, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { User as UserEntity } from "@/entities/User";

export default function HomePage() {
  const handleLogin = async () => {
    try {
      await UserEntity.login();
    } catch (error) {
      console.error("Login error:", error);
      alert("שגיאה בתהליך ההתחברות. אנא נסה/י שוב.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 flex items-center justify-center p-6">
      <div className="max-w-md mx-auto text-center">
        
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="inline-block p-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl mb-6">
            <BarChart3 className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            SurveyMaster
          </h1>
          <p className="text-lg text-gray-600">
            הדרך הקלה ליצור, לנהל ולנתח סקרים.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="border-0 shadow-2xl bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl">כניסה למערכת</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                כדי לגשת לאפליקציה יש להתחבר עם חשבון Google מאובטח.
              </p>
              
              <Button 
                onClick={handleLogin}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 py-3 rounded-xl text-lg font-semibold shadow-lg"
              >
                <LogIn className="w-5 h-5 ml-2" />
                התחברות עם Google
              </Button>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">או</span>
                </div>
              </div>

              <Link to={createPageUrl("AuthDemo")}>
                <Button variant="outline" className="w-full py-3 rounded-xl">
                  <Eye className="w-5 h-5 ml-2" />
                  צפייה בדמו התחברות
                </Button>
              </Link>

            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <Link to={createPageUrl("PublicSurveys")}>
            <Button variant="link" className="text-gray-600">
              צפייה בסקרים ציבוריים
            </Button>
          </Link>
        </motion.div>

      </div>
    </div>
  );
}