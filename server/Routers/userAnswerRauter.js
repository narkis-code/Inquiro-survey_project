import express from 'express';

import * as userAnswerController from '../Controllers/userAnswerController.js';

const myRouter=express.Router();


myRouter.get('/:id', userAnswerController.getUserAnswerByID);

myRouter.get('/', userAnswerController.getUserAnswerByQuestionID);

myRouter.post('/',userAnswerController.createUserAnswer);

myRouter.put('/:id',userAnswerController.updateUserAnswer);

myRouter.delete('/:id',userAnswerController.deleteUserAnswer);


export default myRouter;