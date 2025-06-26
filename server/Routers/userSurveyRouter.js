import express from 'express';
import * as userSurveyRouter from '../Controllers/userSurveyController.js';

const myRouter=express.Router();


//לא עובדדדדדדדד


//מביא את כמות התגובות של משתמש מסוים
//רק את אלו שזמן סופי שלהם קיים
myRouter.get('/user/:user_id', userSurveyRouter.getAllClosedUserSurveyCountOfUser);


//מביא את כמות כל התגובות 
//רק את אלו שזמן סופי שלהם קיים
myRouter.get('/', userSurveyRouter.getAllClosedUserSurveyCount);

//נוצר שמשתמש מתחיל לענות על סקר
//לתת טיימר?
myRouter.post('/',userSurveyRouter.createUserInSurvey);//V

//מעדכן שעה סופית של ענייה על סקר
//מוחק את כל התגובות הפתוחות אם נגמר הזמן של ענייה על סקר
myRouter.put('/:user_id/:survey_id',userSurveyRouter.updateUserInSurvey);//V

// מוחק אם באמצע ענייה על סקר כלומר זמן סופי לא קיים עדיין
//מוחק גם את כל התשובות שהמשתמש ענה????????
myRouter.delete('/:user_id/:survey_id', userSurveyRouter.deleteUserInSurvey);//V 

export default myRouter;

