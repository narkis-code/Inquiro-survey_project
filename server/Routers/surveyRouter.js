import express from 'express';

import * as surveyController from '../Controllers/surveyController.js';


const myRouter=express.Router();

myRouter.get('/', surveyController.getAllUSurveys);

myRouter.get('/openSurveys', surveyController.getOpenSurveys);

myRouter.get('/closedSurveys', surveyController.getClosedSurveys);

myRouter.get('/:id', surveyController.getSurveyByID);

myRouter.get('/:menager_id', surveyController.getSurveyByID);

myRouter.post('/',surveyController.createSurvey);

myRouter.put('/:id',surveyController.updateSurvey);

myRouter.delete('/:id',surveyController.deleteSurvey);


export default myRouter;