
import express from 'express';

import * as questionSurveyController from '../Controllers/questionSurveyController.js';


const myRouter=express.Router();

//שאלה מסוימת
myRouter.get('/:id', questionSurveyController.getQuestionSurveyById);//V

// כל השאלות בסקר מסוים
myRouter.get('/survey/:survey_id', questionSurveyController.getQuestionsSurveyBySurveyID);//V

//כל השאלות
myRouter.get('/', questionSurveyController.getAllQuestionsSurvey);//V

//יצירה
myRouter.post('/',questionSurveyController.createQuestionSurvey);//V

//עדכון
myRouter.put('/:id',questionSurveyController.updateQuestionSurvey);//V

//מחיקה
myRouter.delete('/:id/survey/:survey_id',questionSurveyController.deleteQuestionSurvey);//V

export default myRouter;