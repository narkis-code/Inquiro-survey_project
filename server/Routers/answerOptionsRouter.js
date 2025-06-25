import express from 'express';

import * as answerOptionsController from '../Controllers/answerOptionsController.js';

const myRouter=express.Router();

/*✅*/myRouter.get('/', answerOptionsController.getAllAnswerOptions);
/*✅*/
/*✅*/myRouter.get('/:id', answerOptionsController.getAnswerOptionByID);
/*✅*/
/*✅*/myRouter.post('/',answerOptionsController.createAnswerOption);
/*✅*/
/*✅*/myRouter.put('/:id',answerOptionsController.updateAnswerOption);
/*✅*/
/*✅*/myRouter.delete('/:id',answerOptionsController.deleteAnswerOption);


export default myRouter;