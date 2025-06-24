import React, { useState, useEffect } from "react";
import { Survey, Response } from "@/entities/all";
import { useParams, Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { formatDuration } from "../components/utils/TimeUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Users, Timer, CheckSquare, BarChart3, Download, Share } from "lucide-react";
import { motion } from "framer-motion";

import SummaryStats from "../components/results/SummaryStats";
import QuestionResult from "../components/results/QuestionResult";
import ShareModal from "../components/results/ShareModal";

export default function SurveyResults() {
  const [survey, setSurvey] = useState(null);
  const [responses, setResponses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const { id: surveyIdFromUrl } = useParams();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const surveyId = urlParams.get('id');

    if (surveyId) {
      loadResults(surveyId);
    }
  }, []);

  const loadResults = async (surveyId) => {
    setIsLoading(true);
    try {
      const allSurveys = await Survey.list();
      const surveyData = allSurveys.find(s => s.id === surveyId);
      setSurvey(surveyData);

      const allResponses = await Response.list();
      const surveyResponses = allResponses.filter(r => r.survey_id === surveyId);
      setResponses(surveyResponses);
    } catch (error) {
      console.error("Error loading survey results:", error);
    }
    setIsLoading(false);
  };

  const handleDownloadCSV = () => {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Question,Answer\n";

    responses.forEach(response => {
        response.answers.forEach(answer => {
            const questionText = survey.questions.find(q => q.id === answer.question_id)?.question.replace(/"/g, '""');
            const answerText = (typeof answer.answer === 'string' ? answer.answer : JSON.stringify(answer.answer)).replace(/"/g, '""');
            csvContent += `"${questionText}","${answerText}"\n`;
        });
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `${survey.title.replace(/ /g, "_")}_results.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const averageCompletionTime = responses.length > 0
    ? responses.reduce((acc, r) => acc + (r.completion_time || 0), 0) / responses.length
    : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">טוען תוצאות...</p>
        </div>
      </div>
    );
  }

  if (!survey) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 flex items-center justify-center p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">הסקר לא נמצא</h2>
        <p className="text-gray-600 mt-2">לא הצלחנו למצוא את הסקר שחיפשת.</p>
        <Link to={createPageUrl("MySurveys")} className="mt-4">
          <Button>חזרה לסקרים שלי</Button>
        </Link>
      </div>
    );
  }

  return (
    <>
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        surveyId={survey.id}
        surveyTitle={survey.title}
      />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-purple-50 p-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link to={createPageUrl("MySurveys")} className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
              <ArrowLeft className="w-4 h-4" />
              חזרה לכל הסקרים
            </Link>

            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{survey.title}</h1>
                <p className="text-gray-600">{survey.description}</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setIsShareModalOpen(true)}><Share className="w-4 h-4 mr-2" /> שתף</Button>
                <Button onClick={handleDownloadCSV} className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"><Download className="w-4 h-4 mr-2" /> הורדת דוח</Button>
              </div>
            </div>
          </motion.div>

          <SummaryStats
            totalResponses={responses.length}
            avgCompletionTime={formatDuration(averageCompletionTime)}
            questionsCount={survey.questions.length}
          />

          <div className="mt-8 space-y-8">
            {survey.questions.map((question, index) => (
              <QuestionResult
                key={question.id}
                question={question}
                responses={responses}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}