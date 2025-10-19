import React from "react";
import { Link } from "react-router-dom";
import "../CSS/NotFound.css";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found-container">
      <div className="icon-box">
        <AlertTriangle size={64} />
      </div>
      <h1>404 - הדף לא נמצא</h1>
      <p>אופס! הדף שחיפשת לא קיים או הועבר למקום אחר.</p>
      <Link to="/" className="back-home-button">
        חזור לדף הבית
      </Link>
    </div>
  );
}