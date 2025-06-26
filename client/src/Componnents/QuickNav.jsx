import React from "react";
import "../CSS/QuickNav.css";

export default function QuickNav({ title1, title2 }) {
  return (
    <div className="quick-nav">
      <div className="quick-nav-text">
        <h3>{title1}</h3>
        <p>{title2}</p>
      </div>
      <button className="quick-nav-button">+</button>
    </div>
  );
}
