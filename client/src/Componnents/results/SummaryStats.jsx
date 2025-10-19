import React from "react";

const ICONS = {
  users: (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M17 20h5v-2a4 4 0 0 0-3-3.87M9 20H4v-2a4 4 0 0 1 3-3.87M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm6 13v-2a4 4 0 0 0-3-3.87M6 7a4 4 0 1 1 8 0" />
    </svg>
  ),
  timer: (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 2h6" />
    </svg>
  ),
  check: (
    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
      <path d="M9 12l2 2l4 -4M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2H4a2 2 0 0 1 -2 -2V8a2 2 0 0 1 2 -2z" />
    </svg>
  ),
};

const StatCard = ({ icon, title, value, color }) => (
  <div
    className="card-hover"
    style={{
      borderRadius: "12px",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
      background: "rgba(255, 255, 255, 0.8)",
      backdropFilter: "blur(6px)",
      padding: "24px",
      display: "flex",
      alignItems: "center",
      gap: "16px",
    }}
  >
    <div
      style={{
        padding: "16px",
        borderRadius: "12px",
        background: `linear-gradient(to bottom right, ${color[0]}, ${color[1]})`,
      }}
    >
      {ICONS[icon]}
    </div>
    <div>
      <p style={{ fontSize: "14px", color: "#4b5563", margin: 0 }}>{title}</p>
      <p style={{ fontSize: "24px", fontWeight: "bold", color: "#111827", margin: 0 }}>{value}</p>
    </div>
  </div>
);

export default function SummaryStats({ totalResponses, avgCompletionTime, questionsCount }) {
  const stats = [
    { title: "סה\"כ תגובות", value: totalResponses, icon: "users", color: ["#3b82f6", "#06b6d4"] },
    { title: "זמן מילוי ממוצע", value: avgCompletionTime, icon: "timer", color: ["#8b5cf6", "#ec4899"] },
    { title: "מספר שאלות", value: questionsCount, icon: "check", color: ["#10b981", "#84cc16"] },
  ];

  return (
    <div
      className="stats-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "24px",
      }}
    >
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
