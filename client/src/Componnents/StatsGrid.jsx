import React from "react";
import StatCard from "./StatCard"; // או הנתיב המתאים

export default function StatsGrid({ stats }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          number={stat.number}
        />
      ))}
    </div>
  );
}
