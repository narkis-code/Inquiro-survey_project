import express from 'express';

import * as questionSurveyController from '../Controllers/questionSurveyController.js';


const myRouter=express.Router();

myRouter.get('/', questionSurveyController.getAllQuestionsSurvey);

myRouter.get('/:id', questionSurveyController.getQuestionSurveyByID);

myRouter.get('/:survey_id', questionSurveyController.getQuestionsSurveyBySurveyID);

myRouter.post('/',questionSurveyController.createQuestionSurvey);

myRouter.put('/:id',questionSurveyController.updateQuestionSurvey);

myRouter.delete('/:id',questionSurveyController.deleteQuestionSurvey);


export default myRouter;