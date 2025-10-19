import { NavLink, useNavigate } from "react-router-dom";
import { BarChart3, Plus, ClipboardList, LogOut, Menu } from "lucide-react";
import { useState } from "react";
import "../CSS/Layout.css";

const navigationItems = [
  { title: "דף הבקרה", url: "/home", icon: BarChart3 },
  { title: "יצירת סקר", url: "/createsurvey", icon: Plus },
  { title: "הסקרים שלי", url: "/mysurveys", icon: ClipboardList },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/Login");
  };

  return (
    <div className={`sidebar ${collapsed ? "collapsed" : "expanded"}`}>
         <button className="logout-btn" onClick={handleLogout}>
        <LogOut />
        {!collapsed && <span>התנתקות</span>}
      </button>
      <button className="toggle-btn" onClick={() => setCollapsed(!collapsed)}>
        <Menu />
      </button>

      <nav className="nav-links">
        {navigationItems.map(({ title, url, icon: Icon }) => (
          <NavLink
            key={url}
            to={url}
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
          >
            <Icon />
            {!collapsed && <span>{title}</span>}
          </NavLink>
        ))}
      </nav>

   
    </div>
  );
}
