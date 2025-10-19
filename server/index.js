import express from 'express';
import surveyRouter from './Routers/surveyRouter.js'
import userSurveyRouter from './Routers/userSurveyRouter.js'
import userRouter from './Routers/usersRouter.js'
import questionsSurveyRouter from './Routers/questionSurveyRouter.js'
import answerOptionRouter from './Routers/answerOptionsRouter.js'
import dashboardRouter from './Routers/dashboardRouter.js'
import userAnswerRouret from './Routers/userAnswerRauter.js'
import surveyResultRouter from './Routers/surveyResultsRouter.js'

import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();

const app=express();

app.use(express.json());
app.use(cors());

app.use('/surveys',surveyRouter )
app.use('/usersurveys',userSurveyRouter )
app.use('/userAnswers',userAnswerRouret )
app.use('/answerOptions',answerOptionRouter )
app.use('/users',userRouter )
app.use('/questions',questionsSurveyRouter )
app.use('/dashboard-stats', dashboardRouter);
app.use('/surveyResult',surveyResultRouter )


const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>console.log(`server running on the port ${PORT}`));
