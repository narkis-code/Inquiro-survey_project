import React, { useState, useEffect } from "react";
import "../CSS/TakeSurvey.css"; // ייבוא קובץ ה-CSS עם העיצוב של הטופס
import { useFetch, fetchFromServer } from "../hooks/useFetch.js";

// קומפוננטת TakeSurvey
export default function TakeSurvey() {
    // מצבים (states)
    const [survey, setSurvey] = useState(); // אחסון נתוני הסקר
    const [questions, setQuestions] = useState([]); // אחסון השאלות מהשרת
    const [answers, setAnswers] = useState([]); // אחסון התשובות של כל שאלה
    const [currentStep, setCurrentStep] = useState(0); // מספר השאלה הנוכחית (0 = פתיחה)
    const [currentQuestion, setCurrentQuestion] = useState(); // מספר השאלה הנוכחית (0 = פתיחה)
    const [isCompleted, setIsCompleted] = useState(false); // האם המשתמש סיים את הסקר
    const [countdown, setCountdown] = useState(5); // טיימר לסיום אחרי שליחה
    const [startTime] = useState(Date.now()); // זמן התחלה למדידת משך הסקר
    const [userAnswers, setUserAnswers] = useState([]); // תשובות שהמשתמש בחר
    const [updateUserAnswerUrl, setupdateUserAnswerUrl] = useState();
    const [resultUpdateAnswer] = useFetch(updateUserAnswerUrl)
    const [errorMsg, setErrorMsg] = useState("");




    // טעינת שאלות מהשרת
    useEffect(() => {
        async function loadQuestions() {
            const qs = await fetchFromServer(`http://localhost:3000/questions/survey/2`);
            console.log(qs)
            setQuestions(qs);
            setSurvey({ // דוגמה - תוכל להחליף בנתוני אמת אם יש
                title: "כותרת הסקר",
                description: "תיאור הסקר",
                questions: qs
            });
        }
        try {
            loadQuestions();
        }
        catch (error) {
            setErrorMsg(error.message)
        }
    }, []);

    // טעינת תשובות לאופציות עבור השאלה הנוכחית
    useEffect(() => {
        async function loadAnswerOptions() {
            if (questions.length > 0 && currentStep > 0) {
                const qid = questions[currentStep - 1]?.id;
                const opts = await fetchFromServer(`http://localhost:3000/answerOptions?question_id=${qid}`);
                console.log(opts)
                setAnswers(opts);
            }
        }
        loadAnswerOptions();
    }, [questions, currentStep]);

    // טיימר לסיום אחרי השליחה
    useEffect(() => {
        if (!isCompleted || countdown <= 0) return;
        const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
        return () => clearTimeout(timer);
    }, [isCompleted, countdown]);

    // שינוי תשובה לשאלה
    const handleAnswerChange = (question_id, answer_id) => {
        setUserAnswers((prev) => {
            const filtered = prev.filter((a) => a.question_id !== question_id);
            return [...filtered, { question_id, answer_id }];
        });
        try {
            setupdateUserAnswerUrl(`answerOptions/${answer_id}`,'PUT',{})
        }
        catch (err) {

        }
    };

    // בדיקה אם השאלה הנוכחית תקפה
    const isCurrentValid = () => {
        if (currentStep === 0) return true;
        const currentQ = questions[currentStep - 1];
        return !currentQ?.required || userAnswers.some(a => a.question_id === currentQ.id);
        return true;
    };

    // מעבר קדימה
    const nextStep = () => {
        setCurrentStep((s) => s + 1)
        setCurrentQuestion(questions[currentStep])
    };

    // חזרה אחורה
    const prevStep = () => setCurrentStep((s) => s - 1);

    // שליחת הסקר
    const submitSurvey = async () => {
        const payload = {
            survey_id: 2,
            completion_time: Math.floor((Date.now() - startTime) / 1000),
            answers: userAnswers
        };
        console.log("Submitting", payload);
        setIsCompleted(true);
    };

    // אם אין עדיין סקר טעון – מציג הודעת טעינה
    if (!survey || !questions.length) return <div className="survey-loading">טוען סקר...</div>;

    // אם הסקר הושלם – הצגת הודעת תודה
    if (isCompleted)
        return (
            <div className="survey-completed">
                <div className="completion-box">
                    <h2>תודה רבה!</h2>
                    <p>התשובות נשמרו. זמן מילוי: {Math.floor((Date.now() - startTime) / 1000)} שניות</p>
                    <p>מעביר לעמוד הראשי בעוד {countdown} שניות...</p>
                </div>
            </div>
        );

    // חישוב אחוז התקדמות
    const progress = (currentStep / (questions.length + 1)) * 100;


    return (
        <div className="survey-wrapper">
            {/* פס התקדמות */}
            <div className="survey-progress">
                <div className="progress-label">
                    {currentStep} מתוך {questions.length + 1} ({Math.round(progress)}%)
                </div>
                <div className="progress-bar">
                    <div style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            {/* שלב פתיחה */}
            {currentStep === 0 ? (
                <div className="survey-card">
                    <h1>{survey.title}</h1>
                    <p>{survey.description}</p>
                    <button onClick={nextStep}>התחלת הסקר</button>
                </div>
            ) : (
                <div className="survey-card">
                    <div className="question-meta">
                        שאלה {currentStep} {currentQuestion?.required && "*"}
                    </div>
                    <div className="question-text">{currentQuestion?.description}</div>

                    <QuestionRenderer
                        question={currentQuestion}
                        answers={answers}
                        onAnswerChange={handleAnswerChange}
                    />

                    {/* ניווט קדימה ואחורה */}
                    <div className="survey-nav">
                        {currentStep > 0 && <button onClick={prevStep}>קודם</button>}
                        {currentStep === questions.length ? (
                            <button disabled={!isCurrentValid()} onClick={submitSurvey}>שליחה</button>
                        ) : (
                            <button disabled={!isCurrentValid()} onClick={nextStep}>הבא</button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

// קומפוננטה שמציגה רק שאלות מסוג רדיו (multiple_choice)
function QuestionRenderer({ question, answers, onAnswerChange }) {
    return (
        <ul className="question-options">
            {errorMsg && <p className="error">{errorMsg}</p>}
            {answers.map((opt, i) => (
                <li key={i}>
                    <label>
                        <input
                            type="radio"
                            name={question.id}
                            value={opt.id}
                            onChange={() => onAnswerChange(question.id, opt.id)}
                        />
                        {opt.answer_option}
                    </label>
                </li>
            ))}
        </ul>
    );
}
