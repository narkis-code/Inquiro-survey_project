import { useEffect, useRef, useState } from "react";
import SurveysList from "../Componnents/SurveyList.jsx";
import StatsCard from "../Componnents/StatCard.jsx";
import QuickNav from "../Componnents/QuickNav.jsx";
import { useFetch } from "../hooks/useFetch";
import "../CSS/DashboardPage.css";
import { Plus, BarChart3, Users, Zap, ClipboardList } from "lucide-react";

export default function DashboardPage() {
  const firstLoadRef = useRef(true);
  const [stats] = useFetch("dashboard-stats");

  const totalSurveys = stats?.totalSurveys || 0;//survey מחזיר את כמות הסקרים
  const activeSurveys = stats?.activeSurveys || 0;//survey מחזיר את כמות הסקרים הפעילים
  const totalResponses = stats?.totalResponses || 0;//usersurvey מחזיר את כל התגובות 
  const totalUsers = stats?.totalUsers || 0;//user מחזיר את כל המשתמשים
  const avgResponses = totalSurveys ? (totalResponses / totalSurveys).toFixed(1) : 0;

  const [currentPage, setCurrentPage] = useState(1);
  const [surveys, setSurveys] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCountSurveys, setTotalCount] = useState(0);

  const url = `surveys?page=${currentPage}`;
  const [data] = useFetch(url);

  useEffect(() => {
    if (data) {
      setSurveys(data.surveys || []);
      if (firstLoadRef.current) {
      // רק בפעם הראשונה מעדכנים טווח עמודים וסך
      setTotalPages(data.totalPages ?? 1);
      setTotalCount(data.totalCountSurveys ?? 0);
      firstLoadRef.current = false;
    }
    }
  }, [data]);

  // פונקציה לעדכון עמוד
  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h1>ברוכים הבאים ל-SurveyMaster</h1>
        <p>צרו ונהלו סקרים בקלות עם ממשק מתקדם ותובנות עמוקות</p>
      </header>

      <section className="stats-container">
        <StatsCard
          title="סך כל הסקרים"
          value={totalSurveys}
          icon={BarChart3}
          color="blue"
        />
        <StatsCard
          title="סקרים פעילים"
          value={activeSurveys}
          icon={Zap}
          color="green"
          trend={`${Math.round((activeSurveys / (totalSurveys || 1)) * 100)}% מהסקרים`}
        />
        <StatsCard
          title="סך התגובות"
          value={totalResponses}
          icon={Plus}
          color="purple"
          trend={`ממוצע ${avgResponses} לסקר`}
        />
        <StatsCard
          title="סך לקוחות"
          value={totalUsers}
          icon={Users}
          color="orange"
        />
      </section>

      <main className="dashboard-main-layout">
        <section className="dashboard-surveys-column">
          <SurveysList
            surveys={surveys}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </section>
        <section className="dashboard-quick-nav-column">
          <QuickNav
            title="יצירה סקר חדש "
            value="צרו סקר חדש במהירויות ובקלות"
            icon={Plus}
          />
          <QuickNav
            title="הסקרים שלי"
            value="נהל את כל הסקרים שלך"
            icon={ClipboardList}
          />
          <div className="tip-box">
            <h3>💡 טיפ מהיר</h3>
            <p>
              השתמשו בשאלות מגוונות כמו בחירה מרובה, דירוג וטקסט חופשי כדי לקבל תובנות מעמיקות יותר
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}



