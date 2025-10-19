import * as answerOptionsModel from '../Models/answerOptionsModel.js';
import * as questionSurveyModel from '../Models/questionSurveyModel.js';
import * as surveyModel from '../Models/surveyModel.js';

// קבלת כל התשובות הקיימות עם סינונים
export async function getAllAnswerOptions(req, res) {
    try {
        const data = Object.keys(req.query).length > 0
            ? await answerOptionsModel.getAnswerOption(req.query)
            : await answerOptionsModel.getAllAnswerOptions();
        return res.status(200).json(data);
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// קבלת אפשרות תשובה לפי ID
export async function getAnswerOptionByID(req, res) {
    try {
        const answer_option = await answerOptionsModel.getAnswerOptionById(req.params.id);
        if (!answer_option) {
            return res.status(404).json({ error: "Answer option not found" });
        }
        return res.status(200).json(answer_option);
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// מחיקת תשובה בסקר – רק אם הסקר במצב טיוטה
export async function deleteAnswerOption(req, res) {
    try {
        const draftOk = await isOnDraftByAnswerId(req.params.id);
        if (!draftOk) {
            return res.status(400).json({ error: "Survey is not in draft" });
        }
        const result = await answerOptionsModel.deleteAnswerOption(req.params.id);
        return res.status(200).json({ deletedRows: result });
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// מחיקת כל אפשרויות התשובה לשאלה
export async function deleteAllAnswerOption(req, res) {
    try {
        const result = await answerOptionsModel.deleteAllAnswerOption(req.body.question_id);
        return res.status(200).json({ deletedRows: result });
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// עדכון אפשרות תשובה – רק אם הסקר במצב טיוטה
export async function updateAnswerOption(req, res) {
    try {
        const draftOk = await isOnDraftByAnswerId(req.params.id);
        if (!draftOk) {
            return res.status(400).json({ error: "Survey is not in draft" });
        }
        const result = await answerOptionsModel.updateAnswerOption(req.params.id, req.body);
        return res.status(200).json(result);
    } catch (error) {
        return res.status(500).json({ error: `failed ${error.message || error}` });
    }
}

// יצירת אפשרות תשובה – רק אם הסקר במצב טיוטה
export async function createAnswerOption(req, res) {
    try {
        const questionId = req.body.question_id;
        if (!questionId) {
            return res.status(400).json({ error: "Missing question_id in request body" });
        }

        const draftOk = await isOnDraftByQuestionId(questionId);
        if (!draftOk) {
            return res.status(400).json({ error: "Survey is not in draft" });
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

//
// פונקציות עזר לבדיקת סטטוס טיוטה
//

// לפי answer_option_id
async function isOnDraftByAnswerId(answerId) {
    const status = await surveyModel.getSurveyStatusByAnswerOptionId(answerId);
    if (!status) {
        throw new Error("Survey not found for given answer option");
    }
    if (status !== "draft") {
        throw new Error("Survey is not in draft status");
    }
    return true;
}

// לפי question_id
async function isOnDraftByQuestionId(questionId) {
    const status = await surveyModel.getSurveyStatusByQuestionId(questionId);
    if (!status) {
        throw new Error("Survey not found for given question");
    }
    if (status !== "draft") {
        throw new Error("Survey is not in draft status");
    }
    return true;
}