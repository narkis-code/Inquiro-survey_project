// import React from "react";
// import "../CSS/StatCard.css";

// export default function StatsCard({ title, value, icon: Icon, color = "blue", trend }) {
//   return (
//     <div className="stats-card">
//       <div className={`icon-circle icon-${color}`}>
// {Icon && <Icon className={`icon-inner icon-${color}-text`} />}
//       </div>
//       <div className="stats-info">
//         <p className="stats-title">{title}</p>
//         <p className="stats-value">{value}</p>
//         {trend && <p className="stats-trend">{trend}</p>}
//       </div>
//     </div>
//   );
// }
import React from "react";
import "../CSS/StatCard.css";

export default function StatsCard({ title, value, icon: Icon, color = "blue", trend }) {
  return (
    <div className={`stats-card card-${color}`}>
      <div className="icon-wrapper">
       
        <div className={`icon-circle icon-${color}`}>
            {Icon && <Icon className="icon-inner" />}
        </div> 
      </div>

      <div className="stats-info">
        <p className="stats-title">{title}</p>
        <p className="stats-value">{value}</p>
        {trend && <p className="stats-trend">{trend}</p>}
      </div>
    </div>
  );
}
