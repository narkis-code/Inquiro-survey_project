import React, { useState } from "react";
import SurveyCard from "./SurveyCard"; 
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function SurveysList({ surveys, itemsPerPage = 5 }) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(surveys.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentSurveys = surveys.slice(startIndex, startIndex + itemsPerPage);

  const goToPrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const goToNext = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-900">הסקרים החדשים</h2>

      <div className="space-y-4">
        {currentSurveys.map((survey, index) => (
          <SurveyCard key={index} {...survey} />
        ))}
      </div>

      {/* פאגינציה */}
      <div className="flex justify-center items-center gap-4 mt-4">
        <button
          onClick={goToPrev}
          disabled={currentPage === 1}
          className="p-2 rounded-full border shadow-sm disabled:opacity-50"
        >
          <ChevronRight className="w-5 h-5" /> {/* RTL: ימינה = הקודם */}
        </button>

        <span className="text-sm text-gray-600">
          עמוד {currentPage} מתוך {totalPages}
        </span>

        <button
          onClick={goToNext}
          disabled={currentPage === totalPages}
          className="p-2 rounded-full border shadow-sm disabled:opacity-50"
        >
          <ChevronLeft className="w-5 h-5" /> {/* RTL: שמאלה = הבא */}
        </button>
      </div>
    </div>
  );
}
