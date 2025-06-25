// import * as answerOptionsModel from '../Models/answerOptionsModel';
// import * as questionSurveyModel from '../Models/questionSurveyModel';
// import * as surveyModel from '../Models/surveyModel';
// //קבלת אפשרות תשובה לשאלה
// export async function getAnswerOptionByID(req, res) {
//     try {
//         console.log('in get answer_option by id')
//         const answer_options = await answerOptionsModel.getAnswerOptionById({ id: req.params.id });
//         res.status(200).json(answer_options);
//     }
//     catch (error) {
//         res.status(500).json({ error: `failed ${error}` });
//     }
// }
// //קבלת כל התשובות לשאלה בסקר
// export async function getAnswerOptionByQuestionID(req, res) {
//     try {
//         const answer_options = await answerOptionsModel.getAnswerOptionByQuestionID(req.params.question_id);
//         res.status(200).json(answer_options);
//     }
//     catch (error) {
//         res.status(500).json({ error: `failed ${error}` });
//     }
// }
// //בדיקה האם הסקר במצב טיוטה
// async function isOnDraft(answerId, res) {
//     try {
//         const answer =await getAnswerOptionByID(answerId);
//         if (!answer) {
//             res.status(401).json({ error: `answer option is not exist` });
//         }
//         else {
//             const question =await questionSurveyModel.getQuestionSurveyById(answer.question_id)
//             if (!question) {
//                 res.status(401).json({ error: `question is not exist` });
//             }
//             else {
//                 const status = surveyModel.getStatus(question.survey_id)
//                 if (status != "on-draft")
//                     res.status(401).json({ error: `survey is not exist on draft` });
//                 else {
//                     return true;
//                 }
//             }



//         }
       
//     }
//     catch (error) {
//         res.status(500).json({ error: `failed ${error}` });
//     }
// }
// // מחיקת תשובה לשאלה בסקר-צריך רק אם לא התחילו לענות עליה
// export async function deleteAnswerOption(req, res) {
//     try {
//         if (isOnDraft(req.params.id, res)) {
//             const result = await answerOptionsModel.deleteAnswerOption(req.params.id);
//             res.status(200).json(result);
//         }
//     }
//     catch (error) {
//         res.status(500).json({ error: `failed ${error}` });
//     }
// }


// // עדכון תשובה לשאלה בסקר-רק אם לא התחילו לענות עליה
// export async function updateAnswerOption(req, res) {
//     try {
//         if (isOnDraft(req.params.id, res)) {
//             const result = await answerOptionsModel.updateAnswerOption(req.body);
//             res.status(200).json(result);
//         }
//     }
//     catch (error) {
//         res.status(500).json({ error: `failed ${error}` });
//     }
// }

// // ?יצירת תשובה לשאלה בסקר-רק אם הסקר עדיין ראיוי לעריכה- איך עושים את זה
// export async function createAnswerOption(req, res) {
//     try {
//         if (isOnDraft(req.params.id, res)) {
//             const result = await answerOptionsModel.createAnswerOption(req.body);
//             res.status(200).json(result);
//         }
//     }
//     catch (error) {
//         res.status(500).json({ error: `failed ${error}` });
//     }
// }
import * as answerOptionsModel from '../Models/answerOptionsModel.js';
import * as questionSurveyModel from '../Models/questionSurveyModel.js';
import * as surveyModel from '../Models/surveyModel.js';

// קבלת כל התשובות הקימות-עם סינונים...
export async function getAllAnswerOptions(req, res) {
    try {
        if (Object.keys(req.query).length > 0) {
            const users = await answerOptionsModel.getAnswerOption(req.query);
            return res.status(200).json(users);
        } else {
            const answer_options = await answerOptionsModel.getAllAnswerOptions();
            return res.status(200).json(answer_options);
        }
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// קבלת אפשרות תשובה לשאלה
export async function getAnswerOptionByID(req, res) {
    try {
        console.log('in get answer_option by id');
        const answer_option = await answerOptionsModel.getAnswerOptionById(req.params.id);
        if (!answer_option) {
            return res.status(404).json({ error: "Answer option not found" });
        }
        return res.status(200).json(answer_option);
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// קבלת כל התשובות לשאלה בסקר
export async function getAnswerOptionByQuestionID(req, res) {
    try {
        const answer_options = await answerOptionsModel.getAnswerOptionByQuestionID(req.params.question_id);
        return res.status(200).json(answer_options);
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// בדיקה האם הסקר במצב טיוטה
async function isOnDraft(answerId) {
    try {
        const answer = await answerOptionsModel.getAnswerOptionById(answerId);
        if (!answer) {
            throw new Error("answer option does not exist");
        }

        const question = await questionSurveyModel.getQuestionSurveyById(answer.question_id);
        if (!question) {
            throw new Error("question does not exist");
        }

        const status = await surveyModel.getStatus(question.survey_id);
        if (status !== "active") {
            throw new Error("survey is not in draft status");
        }

        return true;
    } catch (error) {
        throw error;
    }
}

// מחיקת תשובה לשאלה בסקר - צריך רק אם לא התחילו לענות עליה
export async function deleteAnswerOption(req, res) {
    try {
        const draftOk = await isOnDraft(req.params.id);
        if (!draftOk) {
            return res.status(400).json({ error: "Survey is not on draft" });
        }
        const result = await answerOptionsModel.deleteAnswerOption(req.params.id);
        return res.status(200).json({ deletedRows: result });
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

export async function deleteAllAnswerOption(req, res) {
    try {
        const result = await answerOptionsModel.deleteAllAnswerOption(req.body.question_id);
        return res.status(200).json({ deletedRows: result });
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}
// עדכון תשובה לשאלה בסקר - רק אם לא התחילו לענות עליה
export async function updateAnswerOption(req, res) {
    try {
        const draftOk = await isOnDraft(req.params.id);
        if (!draftOk) {
            return res.status(400).json({ error: "Survey is not on draft" });
        }
        // נניח שה-id בא ב-req.params, ונתוני העדכון ב-req.body
        const result = await answerOptionsModel.updateAnswerOption(req.params.id, req.body);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// יצירת תשובה לשאלה בסקר - רק אם הסקר עדיין ראוי לעריכה
export async function createAnswerOption(req, res) {
    try {
        const questionId = req.body.question_id;
        if (!questionId) {
            return res.status(400).json({ error: "Missing question_id in request body" });
        }

        // מקבלים את כל התשובות הקיימות כדי לבדוק את המקסימום
        const draftOk = await isOnDraftByQuestionId(questionId);
        console.log(draftOk)
        if (!draftOk) {
            return res.status(400).json({ error: "Survey is not on draft" });
        }

        const result = await answerOptionsModel.createAnswerOption(req.body);
        if (!result) {
            return res.status(400).json({ error: "Max answers limit reached" });
        }

        return res.status(200).json(result);
    } catch (error) {
        return res.status(400).json({ error: error.message || "Failed" });
    }
}

// פונקציה עזרית לבדיקת טיוטה לפי question_id במקום answer_id
async function isOnDraftByQuestionId(questionId) {
    try {
        const question = await questionSurveyModel.getQuestionSurveyById(questionId);
        if (!question) {
            throw new Error("question does not exist");
        }
        const status = await surveyModel.getStatus(question.survey_id);
        console.log(status)
        if (status != 'active') {
            throw new Error("survey is not in draft status");
        }
        return true;
    } catch (error) {
        throw error;
    }
}
