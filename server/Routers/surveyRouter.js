// import express from 'express';

// import * as surveyController from '../Controllers/surveyController.js';
// import { isSurveyOwner, verifyToken } from '../Middleware/outh.js';


// const myRouter=express.Router();


// // myRouter.get('/open', surveyController.getOpenSurveys);//v

// // myRouter.get('/closed', surveyController.getClosedSurveys);//v

// myRouter.get('/manager/',verifyToken, surveyController.getSurveyByManagerID);

// myRouter.get('/', surveyController.getSurveyByID);//V

// myRouter.get('/', surveyController.getAllValidSurveys);

// myRouter.put('/',verifyToken,isSurveyOwner,surveyController.updateSurvey);

// myRouter.delete('',verifyToken,isSurveyOwner,surveyController.deleteSurvey);

// myRouter.post('/',verifyToken,surveyController.createSurvey);
// export default myRouter;

// //פונקציה אחת
// //  כמות סקרים שהם לא טיוטה//כמות סקרים פעילים//כמות ענו על סקרים
 import express from 'express';

import * as surveyController from '../Controllers/surveyController.js';
import {isSurveyOwner,verifyToken}  from '../Middleware/outh.js';


const myRouter=express.Router();


myRouter.get('/manager/search',verifyToken,surveyController.getSearchSurveyByManager);
myRouter.get('/manager',verifyToken,surveyController.getSurveyByManagerID);
myRouter.get('/', surveyController.getAllValidSurveys);

myRouter.post('/',verifyToken,surveyController.createSurvey);
myRouter.put('/:id',verifyToken,isSurveyOwner,surveyController.updateSurvey);
myRouter.delete('/:id',verifyToken,isSurveyOwner,surveyController.deleteSurvey);

myRouter.get('/:id',surveyController.getSurveyByID);

export default myRouter;

