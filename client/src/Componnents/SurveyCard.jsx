import React from "react";
import "../CSS/SurveyCard.css";

export default function SurveyCard({subject,status,answersCount,start_date, handleTake,handleResult }) {

//חישוב תאריך התחלה
 function formatDateHebrewShort(dateInput) {
    const dateObj = new Date(dateInput);
    const options = { day: 'numeric', month: 'long' };
    return new Intl.DateTimeFormat('he-IL', options).format(dateObj);
  }

  return (
    <div className="survey-card">
      <div className="survey-card-text">
        <h3>{subject}</h3>
      </div>

      <div className="survey-card-info">
        <span className="survey-card-status">{status}</span>

        <div className="survey-card-buttons">
          <button onClick={handleResult}>תוצאות 📶</button>
          {status!="closed"&& <button onClick={handleTake}>קח חלק 👁️</button>}
        </div>

        <div className="survey-card-meta">
          <span>🗓️  נוצר  {formatDateHebrewShort(start_date)} </span>
          <span>  תגובות  {answersCount} </span>
        </div>
      </div>
    </div>
  );
}
