import express from 'express';

import * as userAnswerController from '../Controllers/userAnswerController.js';
import { verifyToken } from '../Middleware/outh.js';

const myRouter=express.Router();


myRouter.get('/:id', userAnswerController.getUserAnswerByID);

myRouter.get('/', userAnswerController.getUserAnswerByQuestionID);

myRouter.post('/',verifyToken,userAnswerController.createUserAnswers);

// myRouter.put('/:id',userAnswerController.updateUserAnswer);

myRouter.delete('/:id',userAnswerController.deleteUserAnswer);//לא משתמשים בזה


export default myRouter;