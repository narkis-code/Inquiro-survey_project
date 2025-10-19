import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "../CSS/TakeSurvey.css"; // ייבוא קובץ ה-CSS עם העיצוב של הטופס
import { useFetch, fetchFromServer } from "../hooks/useFetch.js";
import { useNavigate } from "react-router-dom";


// קומפוננטת TakeSurvey
export default function TakeSurvey() {
    // מצבים (states)
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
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
    const { id: surveyId } = useParams();

    const [selectQus, setSelectQau] = useState();
    const [selectAnswer, setSelectAnswer] = useState()



    function formatDateToMySQL(date) {
        return date.toISOString().slice(0, 19).replace('T', ' ');
    }
    // טעינת שאלות מהשרת
    useEffect(() => {

        try {
            loadQuestions();
        }
        catch (error) {
            setErrorMsg(error.message)
        }
    }, [surveyId]);

    // טעינת תשובות לאופציות עבור השאלה הנוכחית
    useEffect(() => {
        async function loadAnswerOptions() {
            if (questions.length > 0 && currentStep > 0) {
                const qid = questions[currentStep - 1]?.id;
                const opts = await fetchFromServer(`answerOptions?question_id=${qid}`);
                console.log(opts)
                setAnswers(opts);
            }
        }
        loadAnswerOptions();
    }, [questions, currentStep]);

    // טיימר לסיום אחרי השליחה
    useEffect(() => {
        if (!isCompleted || countdown <= 0) return;

        const timer = setTimeout(() => {
            setCountdown((c) => {
                const next = c - 1;

                if (next === 0) {
                    navigate("/home");
                }

                return next;
            });
        }, 1000);

        return () => clearTimeout(timer);
    }, [isCompleted, countdown]);

    async function loadQuestions() {
        const qs = await fetchFromServer(`questions/survey/${surveyId}`);
        console.log(qs)
        setQuestions(qs);
        setSurvey({ // דוגמה - תוכל להחליף בנתוני אמת אם יש
            title: "כותרת הסקר",
            description: "תיאור הסקר",
            questions: qs
        });
    }
    // שינוי תשובה לשאלה
    const handleAnswerChange = (question_id, answer_id) => {
        setSelectQau(question_id);
        setSelectAnswer(answer_id)
        setUserAnswers((prev) => {
            const filtered = prev.filter((a) => a.question_id !== question_id);
            return [...filtered, { question_id, answer_id }];
        });
        // try {
        //     setupdateUserAnswerUrl(`answerOptions/${answer_id}`, 'PUT', {})
        // }
        // catch (err) {

        // }
    };

    // בדיקה אם השאלה הנוכחית תקפה
    const isCurrentValid = () => {
        if (currentStep === 0) return true;
        const currentQ = questions[currentStep - 1];
        return !currentQ?.required || userAnswers.some(a => a.question_id === currentQ.id);
        return true;
    };
    const startSurvey = async () => {
        try {
            const result = await fetchFromServer(`userSurveys/`, 'POST', { survey_id: surveyId, start_date: formatDateToMySQL(new Date()), end_date: null });
            console.log(result)
            setCurrentStep((s) => s + 1)
            setCurrentQuestion(questions[currentStep])
        }
        catch (err) {
            console.log(err)
            if (err.message === "user already answered this survey")
                alert("תשובותיך לסקר זה כבר נרשמו אצלינו- אתה מועבר לדף הבית");
            else if (err.message === "Survey is not active")
                alert("הסק לא פעיל")

            else
                alert("קרתה שגיאה ביצירת הסקר אתם מועברים לדף הבית")


            navigate('/home');
        }
    }
    // מעבר קדימה
    const nextStep = () => {
        setCurrentStep((s) => s + 1)
        setCurrentQuestion(questions[currentStep])
    };

    // חזרה אחורה
    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep((s) => s - 1)
            setCurrentQuestion(questions[currentStep - 1])
        }
    }


    // שליחת הסקר
    const submitSurvey = async () => {
        try {
            try {
                const result12 = await fetchFromServer(`userAnswers/`, 'POST', { userAnswers: userAnswers, surveyId: surveyId });
                setIsCompleted(true);
            }
            catch (err) {
                alert("הייתה בעיה בשליחת הסקר")
                console.log(err)
            }
        }
        catch (err) {
            alert(err.message);
        }
        const payload = {
            survey_id: 2,
            completion_time: Math.floor((Date.now() - startTime) / 1000),
            answers: userAnswers
        };

    };

    // אם אין עדיין סקר טעון – מציג הודעת טעינה
    if (!surveyId || !questions.length) return <div className="survey-loading">טוען סקר...</div>;

    // אם הסקר הושלם – הצגת הודעת תודה
    if (isCompleted) {
        const time = Date.now();
        return (
            <div className="survey-completed">
                <div className="completion-box">
                    <h2>תודה רבה!</h2>
                    <p>התשובות נשמרו. זמן מילוי: {Math.floor((time - startTime) / 1000)} שניות</p>
                    <p>מעביר לעמוד הראשי בעוד {countdown} שניות...</p>
                </div>
            </div>
        );

    }
    const clearAnswer = (questionId) => {
        setUserAnswers(prev => {
            const newAnswers = { ...prev };
            delete newAnswers[questionId];
            return newAnswers;
        });
    };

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
                    <button onClick={startSurvey}>התחלת הסקר</button>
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

function QuestionRenderer({ question, answers, onAnswerChange, selectedAnswerId }) {
    return (
        <ul className="question-options">
            {/* {errorMsg && <p className="error">{errorMsg}</p>} */}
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
