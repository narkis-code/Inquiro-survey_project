import * as userAnswerModel from '../Models/userAnswerModel.js';

import * as userSurveyModel from '../Models/userSurveyModel.js';
import * as surveyModel from '../Models/userSurveyModel.js';
import {formatDateToMySQL}  from '../tools/date.js'

//הוספת תשובה של משתמש 
export async function createUserAnswers(req, res) {
    try {

        if (!req.body.userAnswers || !req.body.surveyId) {
            return res.status(400).json({ error: "Missing question_id in request body" });
        }


        await userAnswerModel.createUserAnswers(req.body.userAnswers);
        await userSurveyModel.updateUserSurvey(req.id,req.body.surveyId,formatDateToMySQL(new Date()))

        return res.status(200).json("נתונים נשמרו בהצלחה");
    } catch (error) {
        console.log(error)
        return res.status(500).json({ error: error.message || "Failed" });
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
        //  const isdraf = await surveyModel.getStatus(req.query.surveyId);
        // if (isdraf!='druf') {
        //     return res.status(400).json({ error: "Survey is not on draft" });
        // }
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


















