
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/CreateSurvey.css";
import QuestionEditor from "../Componnents/QuestionEditor";
import { fetchFromServer } from "../hooks/useFetch.js";

export default function CreateSurvey() {
    const navigate = useNavigate();
    const [errorMsg, setErrorMsg] = useState([]);
    const [survey, setSurvey] = useState({ subject: "", status: "draft",end_date:null,min_users:0 });
    const [surveyId, setSurveyId] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [isSaving, setIsSaving] = useState(false);
    const [isEditingTitle, setIsEditingTitle] = useState(false); // האם עורכים את שם הסקר
    const [endDate, setEndDate] = useState(""); // תאריך סיום הסקר

    const handleTitleSubmit = async () => {
        if (!survey.subject.trim()) {
            alert("אנא הכנס כותרת לסקר");
            return;
        }
       
        try {
            survey.status = "draft";
            survey.survey_id=surveyId
            const result = await fetchFromServer("surveys", "POST", survey);
            setSurveyId(result.insertId);
            localStorage.setItem("surveyId", result.insertId);
        } catch (err) {
            alert(`שגיאה ביצירת סקר: ${err}`);
        }
    };

    const handleTitleUpdate = async () => {
        try {
            await fetchFromServer(`surveys/${surveyId}`, "PUT", {
                ...survey,
                subject: survey.subject,
                survey_id:surveyId
            });
            alert("שם הסקר עודכן בהצלחה");
            setIsEditingTitle(false);
        } catch (err) {
            alert("שגיאה בעדכון שם הסקר");
        }
    };

    const saveQuestion = async (question) => {
        const qData = { ...question, survey_id: surveyId };
        const result = await fetchFromServer("questions", "POST", qData);
        setQuestions((prev) =>
            prev.map((q) =>
                q.key === question.key ? { ...q, saved: true, id: result.insertId } : q
            )
        );
    };

    const addQuestion = () => {
        if (!surveyId) {
            alert("עליך ליצור סקר לפני הוספת שאלות");
            return;
        }

        const lastQuestion = questions[questions.length - 1];

        if (questions.length > 0 && lastQuestion) {
            if (!lastQuestion.saved) {
                alert("סיים שמירת השאלה הקודמת לפני הוספת שאלה חדשה");
                return;
            }

            if (!lastQuestion.options || lastQuestion.options.length < 2) {
                alert("על כל שאלה להיות עם לפחות שתי אפשרויות תשובה");
                return;
            }
        }

        // יצירת שאלה חדשה
        const updatedQuestions = questions.map((q, idx) =>
            idx === questions.length - 1 ? { ...q, isEditing: false } : q
        );

        const newQuestion = {
            key: Date.now(),
            question: "",
            required: false,
            options: [],
            saved: false,
            isEditing: true,
        };

        setQuestions([...updatedQuestions, newQuestion]);
    };

    const updateQuestion = (key, field, value) => {
        setQuestions((prev) =>
            prev.map((q) => (q.key === key ? { ...q, [field]: value } : q))
        );
    };

    const removeQuestion = async (key) => {
        const questionToDelete = questions.find((q) => q.key === key);
        if (questionToDelete && questionToDelete.id) {
            await fetchFromServer(`questions/${questionToDelete.id}/survey/${surveyId}`, "DELETE",{survey_id:surveyId});
        }
        setQuestions((prev) => prev.filter((q) => q.key !== key));
    };

    const handleDraftSave = () => {
        alert("הסקר נשמר כטיוטה");
        navigate("/mysurveys");
    };

    const handlePublish = async () => {
        if (!surveyId || questions.length === 0) {
            alert("לא ניתן לפרסם סקר ללא שאלות שמורות");
            return;
        }

        if (questions.some((q) => !q.saved)) {
            alert("יש שאלות שלא נשמרו עדיין");
            return;
        }

        if (!endDate) {
            alert("אנא בחרי תאריך סיום לסקר לפני פרסום");
            return;
        }
        if (!endDate) {
            alert("אנא בחרי תאריך סיום לסקר לפני פרסום");
            return;
        }

        // בדיקת תאריך עתידי
        const selectedEnd = new Date(endDate);
        const today = new Date();
        today.setHours(0, 0, 0, 0); // נטרול זמן כדי להשוות רק תאריך

        if (selectedEnd <= today) {
            alert("תאריך הסיום חייב להיות מחר ומעלה (לא תאריך עבר)");
            return;
        }

        try {
            await fetchFromServer(`surveys/${surveyId}`, "PUT", {
                ...survey,
                status: "active",
                min_users: 1,
                start_date: new Date().toISOString().split("T")[0], // תאריך התחלה = עכשיו
                end_date: endDate, // תאריך סיום נבחר ע"י המשתמש
                survey_id:surveyId
            });

            alert("הסקר פורסם בהצלחה!");
            navigate("/home");
        } catch (err) {
            alert("שגיאה בפרסום סקר");
        }
    };

    const handleCancel = async () => {
        if (window.confirm("האם אתה בטוח שברצונך לבטל ולמחוק את הסקר?")) {
            if (surveyId) {
                await fetchFromServer(`surveys/${surveyId}`, "DELETE",{survey_id:surveyId});
            }
            navigate("/home");
        }
    };

    const handleEditQuestion = (key) => {
        setQuestions((prev) =>
            prev.map((q) =>
                q.key === key ? { ...q, isEditing: true } : q
            )
        );
    };

    return (
        <div className="container">
            <div className="wrapper">
                <header className="header">
                    <h1>יצירת סקר חדש</h1>

                    {/* שלב יצירת כותרת הסקר */}
                    {!surveyId ? (
                        <>
                            <input
                                type="text"
                                placeholder="כותרת הסקר"
                                value={survey.subject}
                                onChange={(e) =>
                                    setSurvey((prev) => ({ ...prev, subject: e.target.value }))
                                }
                            />
                           
                            <button onClick={handleTitleSubmit}>צור סקר</button>
                        </>
                    ) : (
                        <div className="survey-header-fields">
                            {/* עריכת שם הסקר לאחר יצירתו */}
                            {isEditingTitle ? (
                                <>
                                    <input
                                        type="text"
                                        value={survey.subject}
                                        onChange={(e) =>
                                            setSurvey((prev) => ({
                                                ...prev,
                                                subject: e.target.value,
                                            }))
                                        }
                                    />
                                    <button onClick={handleTitleUpdate}>שמור</button>
                                </>
                            ) : (
                                <>
                                    <h2>{survey.subject}</h2>
                                    <button onClick={() => setIsEditingTitle(true)}>
                                        ערוך שם סקר
                                    </button>
                                </>
                            )}

                            {/* שדה בחירת תאריך סיום */}
                            <label>
                                תאריך סיום:
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                />
                            </label>
                        </div>
                    )}

                    {/* כפתורי פעולה כלליים */}
                    {surveyId && (
                        <div className="buttons">
                            <button className="outline-button" onClick={handleCancel}>
                                ← חזרה
                            </button>
                            <button
                                className="outline-button"
                                onClick={handleDraftSave}
                                disabled={isSaving}
                            >
                                שמירה כטיוטה
                            </button>
                            <button
                                className="primary-button"
                                onClick={handlePublish}
                                disabled={isSaving}
                            >
                                פרסום סקר
                            </button>
                        </div>
                    )}
                </header>

                {/* רשימת שאלות */}
                {surveyId && (
                    <section className="card">
                        <div className="card-header" style={{ justifyContent: "space-between" }}>
                            <h2 className="card-title">שאלות הסקר {survey.subject}</h2>
                            <button className="add-question-btn" onClick={addQuestion}>
                                + הוספת שאלה
                            </button>
                        </div>
                        <div className="questions-list">
                            {questions.map((q, idx) => (
                                <QuestionEditor
                                    key={q.key}
                                    question={q}
                                    index={idx}
                                    onUpdate={(key, field, value) => updateQuestion(key, field, value)}
                                    onRemove={removeQuestion}
                                    onSave={saveQuestion}
                                    onEdit={handleEditQuestion}
                                    surveyId={surveyId}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}