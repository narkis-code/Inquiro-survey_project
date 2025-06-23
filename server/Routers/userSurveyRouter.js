import express from 'express';

import * as userSurveyRouter from '../Controllers/userSurveyController.js';

//לתקן פה הכל!!!!
const myRouter=express.Router();

myRouter.get('/', userSurveyRouter.getAllUserSurves);

myRouter.get('/:id', userSurveyRouter.getUserByID);

myRouter.post('/',userSurveyRouter.createUser);

myRouter.put('/:id',userSurveyRouter.updateUser);

myRouter.delete('/:id',userSurveyRouter.deleteUser);


export default myRouter;