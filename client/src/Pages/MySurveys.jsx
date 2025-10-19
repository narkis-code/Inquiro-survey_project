import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    Plus, Search, BarChart3, Users, Eye, Share,
    Trash2, Copy, Calendar, Zap, Lock
} from "lucide-react";
import "../CSS/MySurveys.css";
import { useFetch, fetchFromServer } from "../hooks/useFetch";
import useDebounce from "../hooks/useDebounce";

const statusColors = {
    draft: "status-draft",
    active: "status-active",
    closed: "status-closed"
};

const statusLabels = {
    draft: "טיוטה",
    active: "פעיל",
    closed: "סגור"
};

export default function MySurveys() {
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearch = useDebounce(searchTerm, 400);
    const [surveys, setSurveys] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);
    const containerRef = useRef(null);
    const navigate = useNavigate();

    const url =
        debouncedSearch
            ? `surveys/manager/search?query=${debouncedSearch}&page=${currentPage}` :
            `surveys/manager?page=${currentPage}`;

    const [data] = useFetch(url);
    useEffect(() => {
        if (data) {
            setSurveys(Array.isArray(data) ? data : data.surveys || []);
        }
    }, [data]);

    useEffect(() => {
        setCurrentPage(1);
    }, [debouncedSearch]);

    const handleScroll = () => {
        const container = containerRef.current;
        if (!container) return;

        const bottomReached =
            container.scrollTop + container.clientHeight >= container.scrollHeight - 200;

        if (bottomReached && !loading && hasMore) {
            setCurrentPage((prev) => prev + 1);
        }
    };

    const handleUpdateSurveyStatus = async (survey, newStatus) => {
        const updatedSurvey = {
            subject: survey.subject,
            min_users: survey.min_users,
            start_date: survey.start_date,
            end_date: newStatus === "closed" ? new Date().toISOString().split("T")[0] : survey.end_date,
            status: newStatus,
        };
        console.log(JSON.stringify(updatedSurvey));
        updatedSurvey.survey_id=survey.id
        const result = await fetchFromServer(`surveys/${survey.id}`, "PUT", updatedSurvey);
        console.log(JSON.stringify(result));
        setSurveys((prevSurveys) =>
            prevSurveys.map((s) =>
                s.id === survey.id ? { ...s, status: newStatus, end_date: updatedSurvey.end_date } : s
            )
        );


    };

    const handleDeleteSurvey = async (surveyId) => {
        try {
            await fetchFromServer(`surveys/${surveyId}`, "DELETE",{ survey_id:surveyId});
            // עדכון הסטייט המקומי אחרי מחיקה מוצלחת:
            setSurveys((prev) => prev.filter((s) => s.id !== surveyId));
        } catch (error) {
            console.error("שגיאה במחיקת הסקר:", error);
        }
    };

    const handleUpdateSurvey = async (surveyId) => {
        navigate(`/createsurvey/${surveyId}`);

    };

    return (
        <div className="my-surveys-container">
            <div className="my-surveys-content">
                <div className="header-section">
                    <div>
                        <h1 className="page-title">הסקרים שלי</h1>
                        <p className="page-subtitle">נהלו את כל הסקרים שלכם במקום אחד</p>
                    </div>
                </div>

                <div className="search-wrapper">
                    <Search size={16} className="search-icon" />
                    <input
                        className="search-input"
                        placeholder="חפש סקרים..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div
                    className="survey-grid"
                    ref={containerRef}
                    onScroll={handleScroll}
                >

                    {surveys.length === 0 ? (
                        <div className="empty-state">
                            <div className="icon-circle">
                                <BarChart3 size={48} />
                            </div>
                            <h3 className="empty-title">
                                {searchTerm ? "לא נמצאו סקרים" : "עדיין אין לכם סקרים"}
                            </h3>
                            <p className="empty-subtitle">
                                {searchTerm ? "נסו לחפש במילים אחרות" : "התחילו ביצירת הסקר הראשון שלכם"}
                            </p>
                            {!searchTerm && (
                                <Link to="/createsurvey" className="primary-button">
                                    <Plus size={16} /> יצירת סקר ראשון
                                </Link>
                            )}
                        </div>
                    ) : (
                        surveys.map((survey) => (
                            <div key={survey.id} className="card">
                                <div className="card-header">
                                    <span className={`status-badge ${statusColors[survey.status]}`}>
                                        {statusLabels[survey.status]}
                                    </span>
                                </div>

                                <div className="card-title">{survey.subject}</div>


                                <div className="card-info">
                                    <div><Users size={14} /> {survey.answersCount || 0} תגובות</div>
                                    <div><Calendar size={14} />
                                        {new Date(survey.start_date).toLocaleDateString("he-IL", {
                                            day: "2-digit",
                                            month: "2-digit",
                                            year: "2-digit"
                                        })}
                                    </div>
                                    <div>{survey.questionsCount || 0} שאלות</div>
                                </div>

                                <div className="card-actions">
                                    {survey.status !== 'active' && (
                                        <button
                                            onClick={() => handleUpdateSurveyStatus(survey, 'active')}
                                            className="action-button"
                                        >
                                            <Zap size={14} /> הפעל
                                        </button>
                                    )}
                                    {survey.status === 'active' && (
                                        <button
                                            onClick={() => handleUpdateSurveyStatus(survey, 'closed')}
                                            className="action-button"
                                        >
                                            <Lock size={14} /> סגור
                                        </button>
                                    )}
                                    <button
                                        onClick={() => handleDeleteSurvey(survey.id)}
                                        className="action-button delete-button"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                    {survey.status === 'draft' && (
                                        <button
                                            onClick={() => handleUpdateSurvey(survey.id)}
                                            className="action-button"
                                        >
                                            עריכה
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
