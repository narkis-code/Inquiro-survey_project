import React, { useState } from "react";
import { Survey } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Plus, Trash2, Save, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion, AnimatePresence } from "framer-motion";

import QuestionEditor from "../components/survey/QuestionEditor";
import SurveyPreview from "../components/survey/SurveyPreview";

export default function CreateSurvey() {
  const navigate = useNavigate();
  const [survey, setSurvey] = useState({
    title: "",
    description: "",
    questions: [],
    status: "draft",
    settings: {
      allow_anonymous: true,
      multiple_submissions: false,
      show_results: true
    }
  });
  const [showPreview, setShowPreview] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const addQuestion = () => {
    const newQuestion = {
      id: Date.now().toString(),
      type: "multiple_choice",
      question: "",
      options: ["", ""],
      required: false
    };
    setSurvey(prev => ({
      ...prev,
      questions: [...prev.questions, newQuestion]
    }));
  };

  const updateQuestion = (questionId, updates) => {
    setSurvey(prev => ({
      ...prev,
      questions: prev.questions.map(q => 
        q.id === questionId ? { ...q, ...updates } : q
      )
    }));
  };

  const removeQuestion = (questionId) => {
    setSurvey(prev => ({
      ...prev,
      questions: prev.questions.filter(q => q.id !== questionId)
    }));
  };

  const saveSurvey = async (status = "draft") => {
    if (!survey.title.trim()) {
      alert("אנא הכניס כותרת לסקר");
      return;
    }
    if (survey.questions.length === 0) {
      alert("אנא הוסף לפחות שאלה אחת");
      return;
    }

    setIsSaving(true);
    try {
      await Survey.create({ ...survey, status });
      navigate(createPageUrl("MySurveys"));
    } catch (error) {
      console.error("Error saving survey:", error);
      alert("שגיאה בשמירת הסקר");
    }
    setIsSaving(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(createPageUrl("Dashboard"))}
              className="rounded-xl"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">יצירת סקר חדש</h1>
              <p className="text-gray-600">צרו סקר מקצועי עם שאלות מגוונות</p>
            </div>
          </div>
          
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setShowPreview(!showPreview)}
              className="rounded-xl"
            >
              <Eye className="w-4 h-4 mr-2" />
              {showPreview ? "עריכה" : "תצוגה מקדימה"}
            </Button>
            <Button
              onClick={() => saveSurvey("draft")}
              disabled={isSaving}
              variant="outline"
              className="rounded-xl"
            >
              <Save className="w-4 h-4 mr-2" />
              שמירה כטיוטה
            </Button>
            <Button
              onClick={() => saveSurvey("active")}
              disabled={isSaving}
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl"
            >
              פרסום סקר
            </Button>
          </div>
        </motion.div>

        {showPreview ? (
          <SurveyPreview survey={survey} onClose={() => setShowPreview(false)} />
        ) : (
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-right">פרטי הסקר</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                      כותרת הסקר *
                    </label>
                    <Input
                      value={survey.title}
                      onChange={(e) => setSurvey(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="הכניסו כותרת לסקר..."
                      className="text-right"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 text-right">
                      תיאור הסקר
                    </label>
                    <Textarea
                      value={survey.description}
                      onChange={(e) => setSurvey(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="תיאור קצר על מטרת הסקר..."
                      className="text-right h-24"
                    />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-right">שאלות הסקר</CardTitle>
                  <Button
                    onClick={addQuestion}
                    className="bg-purple-600 hover:bg-purple-700 rounded-xl"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    הוספת שאלה
                  </Button>
                </CardHeader>
                <CardContent>
                  <AnimatePresence>
                    {survey.questions.length === 0 ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                      >
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Plus className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">אין שאלות עדיין</h3>
                        <p className="text-gray-500 mb-4">התחילו בהוספת השאלה הראשונה</p>
                        <Button onClick={addQuestion} className="bg-purple-600 hover:bg-purple-700">
                          הוספת שאלה ראשונה
                        </Button>
                      </motion.div>
                    ) : (
                      <div className="space-y-4">
                        {survey.questions.map((question, index) => (
                          <QuestionEditor
                            key={question.id}
                            question={question}
                            index={index}
                            onUpdate={(updates) => updateQuestion(question.id, updates)}
                            onRemove={() => removeQuestion(question.id)}
                          />
                        ))}
                      </div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}