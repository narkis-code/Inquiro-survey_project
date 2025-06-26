import React from "react";
import "../CSS/StatCard.css";

export default function StatCard({ title, number }) {
  return (
    <div className="stat-card">
      {/* icon? */}
      <div className="stat-card-title">{title}</div>
      <div className="stat-card-number">{number}</div>
    </div>
  );
}
