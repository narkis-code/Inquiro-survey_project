import express from 'express';


import * as userSurveyRouter from '../Controllers/userSurveyController.js';


const myRouter=express.Router();


myRouter.get('/', userSurveyRouter.getAllSurvey);//V


myRouter.post('/',userSurveyRouter.createUserInSurvey);//V


myRouter.get('/closed/', userSurveyRouter.getAllClosedSurveyCount);//V


myRouter.put('/:user_id/:survey_id',userSurveyRouter.updateUserInSurvey);//V


myRouter.delete('/:user_id/:survey_id', userSurveyRouter.deleteUserInSurvey);//V


export default myRouter;
