import express from 'express';

import * as answerOptionsController from '../Controllers/answerOptionsController.js';
import { isSurveyOwner, verifyToken } from '../Middleware/outh.js';

const myRouter=express.Router();

myRouter.get('/', answerOptionsController.getAllAnswerOptions);

myRouter.get('/:id', answerOptionsController.getAnswerOptionByID);

myRouter.post('/',verifyToken,isSurveyOwner,answerOptionsController.createAnswerOption);

myRouter.put('/:id',verifyToken,isSurveyOwner,answerOptionsController.updateAnswerOption);

myRouter.delete('/:id',verifyToken,isSurveyOwner,answerOptionsController.deleteAnswerOption);


export default myRouter;