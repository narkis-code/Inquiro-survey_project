import React from "react";
import StatsGrid from "../Componnents/StatsGrid.jsx";
import QuickNavGrid from "../Componnents/QuickNuvGrid.jsx";
import SurveysList from "../Componnents/SurveyList.jsx";
import "../CSS/DashboardPage.css"; // נוסיף CSS חיצוני

export default function DashboardPage() {
const stats = [
    { title: "צפיות השבוע", number: "529" },
    { title: "סך התגובות", number: "9" },
    { title: "סקרים פעילים", number: "3" },
    { title: "כלל הסקרים", number: "4" },
  ];

  const actions = [
    { title1: "יצירת סקר חדש", title2: "צור סקר חדש במהירות ובקלות" },
    { title1: "הסקרים שלי", title2: "נהל את כל הסקרים שלך" },
    { title1: "תגובות מהירות", title2: "התחל עם תגובות מוכנות" },
  ];

  const surveys = [
    {
      title: "שלום",
      description: "שקט ושלווה",
      status: "פעיל",
      answersCount: "2",
      viewersCount: "17",
      date: "יוני 17",
    },
    {
      title: "סקר שביעות רצון",
      description: "סקר לבדוק מה דעתכם על השירות",
      status: "פעיל",
      answersCount: "3",
      viewersCount: "23",
      date: "יוני 12",
    },
    {
      title: "סקר הצעות חדשות",
      description: "כיצד נוכל לשפר את השירות",
      status: "פעיל",
      answersCount: "4",
      viewersCount: "10",
      date: "יוני 10",
    },
  ];
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>ברוכים הבאים ל-SurveyMaster</h1>
        <p>צרו ונהלו סקרים בקלות עם ממשק מתקדם ותובנות עמוקות</p>
      </header>

      <section className="dashboard-stats">
        <StatsGrid stats={stats} />
      </section>

      <main className="dashboard-main">
        <aside className="dashboard-quicknav">
          <QuickNavGrid actions={actions} />
        </aside>
        <section className="dashboard-surveys">
          <SurveysList surveys={surveys} />
        </section>
      </main>
    </div>
  );
}
