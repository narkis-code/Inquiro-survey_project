import React from "react";
import "../CSS/QuickNav.css";
import { Icon } from "lucide-react";

export default function QuickNav({ title, value,icon: Icon }) {
  return (

    <div className="quick-nav">
  <div className="quick-nav-text">
    <h3>{title}</h3>
    <p>{value}</p>
  </div>
  <button className="quick-nav-button">
    <Icon />
  </button>
</div>

  );
}

