import * as userAnswerModel from '../Models/userAnswerModel.js';
import * as questionSurveyModel from '../Models/questionSurveyModel.js';
import * as surveyModel from '../Models/surveyModel.js';
//הוספת תשובה של משתמש 
export async function createUserAnswer(req, res) {
    try {
        const [questionId, surveyId] = req.body;
        if (!questionId || !surveyId) {
            return res.status(400).json({ error: "Missing question_id in request body" });
        }

        // const draftOk = await isOnDraft(questionId);

        const result = await userAnswerModel.createUserAnswer(req.body);
        if (!result) {
            return res.status(400).json({ error: "Max answers limit reached" });
        }

        return res.status(200).json(result);
    } catch (error) {
        return res.status(400).json({ error: error.message || "Failed" });
    }
}
//מחיקה תשובה של משתמש
export async function deleteUserAnswer(req, res) {
    try {
        // const draftOk = await isOnDraft(req.params.id);
        // if (!draftOk) {
        //     return res.status(400).json({ error: "Survey is not on draft" });
        // }
        const result = await userAnswerModel.deleteUserAnswerById(req.params.id);
        return res.status(200).json({ deletedRows: result });
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// עדכון תשובה של משתמש
export async function updateUserAnswer(req, res) {
    try {
        // const draftOk = await isOnDraft(req.params.id);
        if (!draftOk) {
            return res.status(400).json({ error: "Survey is not on draft" });
        }
        const result = await userAnswerModel.updateUserAnswer(req.params.id, req.body);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}
//החזרת כל התשובות של שאלה מסוימת
export async function getUserAnswerByQuestionID(req, res) {
    const questionId = req.query.question_id;
    if (questionId) {
        
        try {
            const answers = await userAnswerModel.getAnswersByQuestionId(req.params.question_id);
            return res.status(200).json(answers);
        } catch (error) {
            return res.status(500).json({ error: `failed ${error.message || error}` });
        }
    }

}

//החזרת תשובה של משתמש
export async function getUserAnswerByID(req, res) {
    try {
        const answer = await userAnswerModel.getUserAnswerById(req.params.id);
        if (!answer_option) {
            return res.status(404).json({ error: "Answer option not found" });
        }
        return res.status(200).json(answer);
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}














// export async function deleteAllAnswerOption(req, res) {
//     try {
//         const result = await answerOptionsModel.deleteAllAnswerOption(req.body.question_id);
//         return res.status(200).json({ deletedRows: result });
//     } catch (error) {
//         return res.status(500).json({ error: `failed ${error.message || error}` });
//     }
// }
// עדכון תשובה לשאלה בסקר - רק אם לא התחילו לענות עליה





