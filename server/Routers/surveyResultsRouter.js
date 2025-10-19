
import * as surveyResultController from '../Controllers/surveyResultController.js';
import express from 'express';


const myRouter=express.Router();

myRouter.get('/:survey_id', surveyResultController.getSurveyResults);

export default myRouter;
