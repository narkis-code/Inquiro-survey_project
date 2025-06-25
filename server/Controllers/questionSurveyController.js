import * as questionSurveyModel from '../Models/questionSurveyModel.js';
import * as answerOptionsModel from '../Models/answerOptionsModel.js';

// CREATE TABLE IF NOT EXISTS question_survey (
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     survey_id INT,
//     description VARCHAR(255),
//     required BOOLEAN NOT NULL DEFAULT FALSE,
//     FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
// );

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
        //לעשות בדיקה שאין כבר תשובות על השאלה
        // const answers=userAnswerModel.
        //{
            const result = await questionSurveyModel.updateQuestionSurvey(req.params.id, req.body);
            res.status(200).json(result)
        //}
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while fetching the update survey' });
    }
  
  }
// קבלת כל השאלות
export async function getAllQuestionsSurvey(req, res) {
    try {
      //?צריך להתייחס לעוד דברים
        const result = await questionSurveyModel.getAllQuestionsSurvey();
        res.status(200).json(result);
  
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: `Server error while fetching the question surveys ${error}` });
    }
  }
//קבלת כל השאלות של סקר מסוים
export async function getQuestionsSurveyBySurveyID(req, res) {
    try {
        const result = await questionSurveyModel.getAllQuestionsInSurvey(req.params.survey_id);
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({ error: `failed ${error}` });
    }
  }
//מחזיר שאלה מסוימת 
 export async function getQuestionSurveyById(req, res) {
    try {
        console.log('in get question survey by id')
        const result = await questionSurveyModel.getQuestionSurveyById( req.params.id );
        res.status(200).json(result);
    }
    catch (error) {
        res.status(500).json({ error: `failed ${error}` });
    }
  }

//להשתמש ON DELETE CASCADE ?
//למחוק שאלה ולדאוג למחוק את כל האופציות שלה
export async function deleteQuestionSurvey(req, res) {
  try {
      // מחיקת כל אופציות התשובה של השאלה
      const resultOfAnswer = await answerOptionsModel.deleteAllAnswerOption(req.params.id);

      // מחיקת השאלה עצמה
      const result = await questionSurveyModel.deleteQuestion(req.params.id, req.body.survey_id);

      // מחזיר תשובה אחת מסכמת
      res.status(200).json({
          deletedAnswerOptions: resultOfAnswer,
          deletedQuestion: result.affectedRows
      });

  } catch (error) {
      res.status(500).json({ error: `delete question failed: ${error.message || error}` });
  } 
 }

