import React from "react";
import SurveyCard from "./SurveyCard";
import { Link, useNavigate } from "react-router-dom";
import "../CSS/SurveyList.css";


import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SurveysList({ surveys, currentPage, totalPages, onPageChange }) {

const navigate = useNavigate();
  const handleTake = (survey) => {
          navigate(`/takeSurvey/${survey.id}`);

  }
  const handleResult = (survey) => {
          navigate(`/surveyresults/${survey.id}`);

  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">הסקרים החדשים</h2>
      <div className="space-y-4">
        {surveys.length === 0 ? (
          <p>אין סקרים להצגה</p>
        ) : (
          surveys.map((survey) => (<SurveyCard key={survey.id} {...survey} handleTake={() => handleTake(survey) }  handleResult={() => handleResult(survey)}
          />
          ))
        )}
      </div>

      <div className="flex justify-center items-center gap-4 mt-4">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="p-2 rounded-full border shadow-sm disabled:opacity-50"
          aria-label="עמוד קודם"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        <span className="text-sm text-gray-600">
          עמוד {currentPage} מתוך {totalPages}
        </span>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="p-2 rounded-full border shadow-sm disabled:opacity-50"
          aria-label="עמוד הבא"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
