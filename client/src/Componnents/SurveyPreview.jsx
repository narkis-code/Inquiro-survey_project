import React from "react";
import "../CSS/SurveyPreview.css";

export default function SurveyPreview({ survey, onClose }) {

  return (
    <div className="survey-container">
      <div className="survey-card">
        <div className="survey-header">
          <div className="survey-header-top">
            <button onClick={onClose} className="survey-back-btn">חזרה לעריכה</button>
            <div className="survey-preview-tag">תצוגה מקדימה</div>
          </div>
          <h2 className="survey-title">{survey.title || "כותרת הסקר"}</h2>
          <p className="survey-description">{survey.description || "תיאור הסקר יופיע כאן"}</p>
        </div>

        <div className="survey-content">
          {survey.questions.length === 0 ? (
            <div className="survey-empty">אין שאלות להצגה עדיין</div>
          ) : (
            survey.questions.map((question, index) => (
              <div className="survey-question" key={question.id}>
                <div className="question-number">{index + 1}</div>
                <div className="question-content">
                  <h3>
                    {question.question || "נוסח השאלה"}
                    {question.required && <span className="required">*</span>}
                  </h3>

                  {question.type === "multiple_choice" && (
                    <div className="radio-group">
                      {question.options?.map((option, i) => (
                        <label key={i} className="radio-option">
                          <input type="radio" name={`q-${index}`} /> {option || `אפשרות ${i + 1}`}
                        </label>
                      ))}
                    </div>
                  )}

                  {question.type === "yes_no" && (
                    <div className="radio-group">
                      <label className="radio-option"><input type="radio" name={`q-${index}`} /> כן</label>
                      <label className="radio-option"><input type="radio" name={`q-${index}`} /> לא</label>
                    </div>
                  )}

                  {question.type === "text" && (
                    <textarea placeholder="כתבו את תשובתכם כאן..." className="text-answer" disabled></textarea>
                  )}

                  {question.type === "rating" && (
                    <div className="rating-stars">
                      {[1, 2, 3, 4, 5].map((_, i) => (
                        <span className="star" key={i}>☆</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))
          )}

          <div className="survey-submit">
            <button className="submit-btn">שליחת התשובות</button>
          </div>
        </div>
      </div>
    </div>
  );
}
