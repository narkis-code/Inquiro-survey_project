import React from "react";
import "../CSS/QuickNav.css";
import { Icon } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function QuickNav({ title, value,icon: Icon,url }) {
  return (

<div className="quick-nav">
  <div className="quick-nav-text">
    <h3>{title}</h3>
    <p>{value}</p>
  </div>
  <NavLink className="quick-nav-button" to={url}>
    <Icon />
  </NavLink>
</div>
  );
}

