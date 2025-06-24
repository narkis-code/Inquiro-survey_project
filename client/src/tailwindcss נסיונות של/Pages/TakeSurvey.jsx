
import React, { useState, useEffect } from "react";
import { Survey, Response } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Star, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { formatDuration } from "@/components/utils/TimeUtils";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function TakeSurvey() {
  const navigate = useNavigate();
  const [survey, setSurvey] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [countdown, setCountdown] = useState(4);
  // Respondent info removed for anonymity
  const [startTime] = useState(Date.now());

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const surveyId = urlParams.get('id');
    if (surveyId) {
      loadSurvey(surveyId);
    }
  }, []);

  useEffect(() => {
    if (!isCompleted) return;

    if (countdown <= 0) {
      navigate(createPageUrl("Dashboard"));
      return;
    }

    const timer = setTimeout(() => {
      setCountdown(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isCompleted, countdown, navigate]);


  const loadSurvey = async (surveyId) => {
    try {
      const surveys = await Survey.list();
      const foundSurvey = surveys.find(s => s.id === surveyId);
      if (foundSurvey && foundSurvey.status === 'active') {
        setSurvey(foundSurvey);
      }
    } catch (error) {
      console.error("Error loading survey:", error);
    }
  };

  const handleAnswerChange = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const isCurrentStepValid = () => {
    if (currentStep === 0) {
      return true; // Intro step is always valid now
    }
    
    const currentQuestion = survey.questions[currentStep - 1];
    if (currentQuestion.required && !answers[currentQuestion.id]) {
      return false;
    }
    return true;
  };

  const nextStep = () => {
    if (currentStep < survey.questions.length) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const submitSurvey = async () => {
    setIsSubmitting(true);
    try {
      const formattedAnswers = Object.entries(answers).map(([questionId, answer]) => ({
        question_id: questionId,
        answer: answer.toString()
      }));

      await Response.create({
        survey_id: survey.id,
        // Respondent name/email removed for anonymity
        answers: formattedAnswers,
        completion_time: Math.floor((Date.now() - startTime) / 1000)
      });

      setIsCompleted(true);
    } catch (error) {
      console.error("Error submitting survey:", error);
    }
    setIsSubmitting(false);
  };

  if (!survey) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">טוען סקר...</p>
        </div>
      </div>
    );
  }

  if (isCompleted) {
    const completionTime = Math.floor((Date.now() - startTime) / 1000); // Calculate completion time
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto"
        >
          <Card className="border-0 shadow-2xl bg-white text-center">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">תודה רבה!</h2>
              <p className="text-gray-600 mb-6">
                התשובות שלכם נשמרו בהצלחה. אנו מעריכים את הזמן שהקדשתם למילוי הסקר.
              </p>
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-xl mb-4">
                <p className="text-sm text-gray-600">
                  זמן מילוי: {formatDuration(completionTime)}
                </p>
              </div>
              <p className="text-sm text-gray-500">
                מעביר אותך לעמוד הראשי בעוד {countdown} שניות...
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  const progress = ((currentStep) / (survey.questions.length + 1)) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 p-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">
                {currentStep} מתוך {survey.questions.length + 1}
              </span>
              <span className="text-sm font-medium text-gray-600">
                {Math.round(progress)}% הושלם
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </motion.div>

        <AnimatePresence mode="wait">
          {currentStep === 0 ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <Card className="border-0 shadow-2xl bg-white">
                <CardHeader className="text-center p-8">
                  <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                    {survey.title}
                  </CardTitle>
                  <p className="text-gray-600">
                    {survey.description}
                  </p>
                </CardHeader>
                <CardContent className="p-8 space-y-4">
                   <p className="text-sm text-center text-gray-500">כל התשובות אנונימיות לחלוטין. לחצו על הכפתור כדי להתחיל.</p>
                  <div className="pt-4">
                    <Button
                      onClick={nextStep}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 py-3 rounded-xl"
                    >
                      התחלת הסקר
                      <ArrowRight className="w-4 h-4 mr-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key={`question-${currentStep}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <Card className="border-0 shadow-2xl bg-white">
                <CardHeader className="p-8">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                      שאלה {currentStep}
                    </span>
                    {survey.questions[currentStep - 1]?.required && (
                      <span className="text-red-500 text-sm">* חובה</span>
                    )}
                  </div>
                  <CardTitle className="text-xl font-bold text-right">
                    {survey.questions[currentStep - 1]?.question}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="p-8">
                  <QuestionRenderer
                    question={survey.questions[currentStep - 1]}
                    answer={answers[survey.questions[currentStep - 1]?.id]}
                    onAnswerChange={(answer) => handleAnswerChange(survey.questions[currentStep - 1].id, answer)}
                  />
                  
                  <div className="flex gap-3 pt-8">
                    <Button
                      variant="outline"
                      onClick={prevStep}
                      className="flex-1 rounded-xl"
                    >
                      קודם
                    </Button>
                    {currentStep === survey.questions.length ? (
                      <Button
                        onClick={submitSurvey}
                        disabled={isSubmitting || !isCurrentStepValid()}
                        className="flex-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 rounded-xl"
                      >
                        {isSubmitting ? "שולח..." : "שליחת תשובות"}
                      </Button>
                    ) : (
                      <Button
                        onClick={nextStep}
                        disabled={!isCurrentStepValid()}
                        className="flex-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl"
                      >
                        הבא
                        <ArrowRight className="w-4 h-4 mr-2" />
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function QuestionRenderer({ question, answer, onAnswerChange }) {
  if (question.type === "multiple_choice") {
    return (
      <RadioGroup value={answer} onValueChange={onAnswerChange}>
        <div className="space-y-3">
          {question.options?.map((option, index) => (
            <div key={index} className="flex items-center space-x-2 space-x-reverse p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <RadioGroupItem value={option} id={option} />
              <Label htmlFor={option} className="text-right cursor-pointer flex-1">
                {option}
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    );
  }

  if (question.type === "yes_no") {
    return (
      <RadioGroup value={answer} onValueChange={onAnswerChange}>
        <div className="space-y-3">
          <div className="flex items-center space-x-2 space-x-reverse p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <RadioGroupItem value="yes" id="yes" />
            <Label htmlFor="yes" className="text-right cursor-pointer flex-1">כן</Label>
          </div>
          <div className="flex items-center space-x-2 space-x-reverse p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <RadioGroupItem value="no" id="no" />
            <Label htmlFor="no" className="text-right cursor-pointer flex-1">לא</Label>
          </div>
        </div>
      </RadioGroup>
    );
  }

  if (question.type === "text") {
    return (
      <Textarea
        value={answer || ""}
        onChange={(e) => onAnswerChange(e.target.value)}
        placeholder="כתבו את תשובתכם כאן..."
        className="text-right min-h-[120px]"
      />
    );
  }

  if (question.type === "rating") {
    return (
      <div className="flex justify-center gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => onAnswerChange(star)}
            className="transition-all duration-200 hover:scale-110"
          >
            <Star
              className={`w-10 h-10 transition-colors ${
                answer >= star ? "text-yellow-400 fill-current" : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
    );
  }

  return null;
}
