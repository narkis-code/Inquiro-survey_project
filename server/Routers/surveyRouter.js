import express from 'express';

import * as surveyController from '../Controllers/surveyController.js';


const myRouter=express.Router();


// myRouter.get('/open', surveyController.getOpenSurveys);//v

// myRouter.get('/closed', surveyController.getClosedSurveys);//v

myRouter.get('/manager/:manager_id', surveyController.getSurveyByManagerID);//v

myRouter.get('/:id', surveyController.getSurveyByID);//V

myRouter.get('/', surveyController.getAllValidSurveys);//V מחזיר את כל הסקרים שהם לא טיוטה

myRouter.put('/:id',surveyController.updateSurvey);//לא עובדדד

myRouter.delete('/:id',surveyController.deleteSurvey);//v

myRouter.post('/',surveyController.createSurvey);//לא עובדדדד
export default myRouter;

//פונקציה אחת
//  כמות סקרים שהם לא טיוטה//כמות סקרים פעילים//כמות ענו על סקרים

