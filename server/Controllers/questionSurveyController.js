import * as questionSurveyModel from '../Models/questionSurveyModel.js';
import * as uswerAnswerModel from '../Models/userAnswerModel.js';

//יצירת שאלה
export async function createQuestionSurvey(req, res) {
    try {
        //צריך ולידציה
          const result = await questionSurveyModel.createQuestion(req.body);
          res.status(200).json(result)

    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Server error while fetching the question survey' });
    }
  }
//עדכון שאלה רק אם עוד לא ענו עליה
export async function updateQuestionSurvey(req, res) {
    try {
        //הולידציה לא כתובה
        // const errors = validateQuestionSurvey(req.body)
        // if (errors.length > 0) {
        //     res.status(401).json({ error: `Validation question was failed: ' ${errors.join(', ')}` })
        // }
        //לעשות בדיקה שאין תשובות על השאלה
        // const answers=userAnswerModel.
        {
            const result = await surveyModel.updateSurvey(req.params.id, req.body);
            res.status(200).json(result)
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while fetching the update survey' });
    }
  
  }
//קבלת שאלה
export async function getQuestionSurveyByID(req, res) {
    try {
        console.log('in get question survey by id')
        const survey = await questionSurveyModel.getQuestionSurveyByID( req.params.id );
        res.status(200).json(survey);
    }
    catch (error) {
        res.status(500).json({ error: `failed ${error}` });
    }
  }
// קבלת כל השאלות
export async function getAllQuestionsSurvey(req, res) {
    try {
       if (Object.keys(req.query).length > 0) {
        const questions = await questionSurveyModel.getAllQuestionsInSurvey(req.params.survey_id);
            res.status(200).json(questions);

        } else {
        const questions = await questionSurveyModel.getAllQuestionsSurvey();
        res.status(200).json(questions);
        }
  
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: `Server error while fetching the question surveys ${error}` });
    }
  }
//קבלת כל השאלות של סקר מסוים
export async function getQuestionsSurveyBySurveyID(req, res) {
    try {
        const survey = await questionSurveyModel.getAllQuestionsInSurvey({ id: req.params.id });
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ error: `failed ${error}` });
    }
  }
//מחיקת שאלה
export async function deleteQuestionSurvey(req, res) {
  try {
      const question = await questionSurveyModel.getQuestionSurveyById(req.arams.id);
      if (!question) {
          res.status(500).json({ error: `You can not delete this question` })
      }
      else {
          res.status(200).json(question);
          const answers = await uswerAnswerModel.getAllQuestionsInSurvey(req.params.id);
          answers.forEach(answer => {
              const result = uswerAnswerModel.deleteUserAnswer(answer.id);
              //לבדוק איך זה נראה במחלקה השם של הפונקציה
          });

          const result = await questionSurveyModel.deleteQuestion(req.params.id);
          res.status(200).json(result);
      }


  } catch (error) {
      res.status(500).json({ error: `delete question was faild: ${error}` })
  }
}








