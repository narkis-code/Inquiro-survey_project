import React from "react";
import "../CSS/SurveyCard.css";

export default function SurveyCard({ title, description, status, answersCount, date, viewersCount }) {
  return (
    <div className="survey-card">
      <div className="survey-card-text">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="survey-card-info">
        <span className="survey-card-status">{status}</span>

        <div className="survey-card-buttons">
          <button>תוצאות</button>
          <button>צפייה 👁️</button>
        </div>

        <div className="survey-card-meta">
          <span>🗓️ {date}</span>
          <span>• {answersCount} תגובות</span>
          <span>• {viewersCount} צופים</span>
        </div>
      </div>
    </div>
  );
}
