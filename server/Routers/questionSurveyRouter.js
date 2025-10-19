
import express from 'express';

import * as questionSurveyController from '../Controllers/questionSurveyController.js';
import { isSurveyOwner, verifyToken } from '../Middleware/outh.js';


const myRouter=express.Router();

myRouter.get('/:id', questionSurveyController.getQuestionSurveyById);//V

myRouter.get('/survey/:survey_id', questionSurveyController.getQuestionsSurveyBySurveyID);//V

myRouter.get('/', questionSurveyController.getAllQuestionsSurvey);//V

myRouter.post('/',verifyToken,isSurveyOwner,questionSurveyController.createQuestionSurvey);//V

myRouter.put('/',verifyToken,isSurveyOwner,questionSurveyController.updateQuestionSurvey);//V

myRouter.delete(':id/survey/:survey_id',verifyToken,isSurveyOwner,questionSurveyController.deleteQuestionSurvey);//V

export default myRouter;