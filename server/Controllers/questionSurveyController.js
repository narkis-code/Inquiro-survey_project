import * as questionSurveyModel from '../Models/questionSurveyModel.js';
import * as answerOptionsModel from '../Models/answerOptionsModel.js';
import * as surveyModel from '../Models/answerOptionsModel.js';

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
    const result = await questionSurveyModel.updateQuestionSurvey(req.id, req.body);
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
    const result = await questionSurveyModel.getQuestionSurveyById(req.params.id);
    res.status(200).json(result);
  }
  catch (error) {
    res.status(500).json({ error: `failed ${error}` });
  }
}

//להשתמש ON DELETE CASCADE ?

export async function deleteQuestionSurvey(req, res) {
  try {
    const resultOfAnswer = await answerOptionsModel.deleteAllAnswerOption(req.params.id);

    const result = await questionSurveyModel.deleteQuestion(req.params.id, req.params.survey_id);
    res.status(200).json({
      deletedAnswerOptions: resultOfAnswer,
      deletedQuestion: result.affectedRows
    });

  } catch (error) {
    res.status(500).json({ error: `delete question failed: ${error.message || error}` });
  }
}