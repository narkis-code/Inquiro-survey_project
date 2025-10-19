import express from 'express';
import * as userSurveyRouter from '../Controllers/userSurveyController.js';
import {isNotSurveyOwner,verifyToken}  from '../Middleware/outh.js';

const myRouter=express.Router();


myRouter.get('/', userSurveyRouter.getAllClosedUserSurveyCount);


myRouter.post('/',verifyToken,userSurveyRouter.createUserInSurvey);//V


myRouter.put('/:survey_id',verifyToken,userSurveyRouter.updateUserInSurvey);//V


myRouter.delete('/:survey_id',verifyToken,userSurveyRouter.deleteUserInSurvey);//V 

export default myRouter;

