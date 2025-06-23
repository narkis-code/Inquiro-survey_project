import * as surveyModel from '../Models/surveyModel.js';
import * as questionSurveyModel from '../Models/questionSurveyModel.js';

//יצירת סקר
export async function createSurvey(req, res) {
  try {
    //   אולי את התנאי הזה לעשות בולידציה? ועוד תנאים נוספים
    // כמו הכותרת שלא יהי אותו הדבר למנהל של הסקר או שהמנהל של הסקר קיים וכו
    if ("start_date" in req.body && "end_date" in req.body) {
      const today = new Date();
      if (req.body.start_date < today || req.body.end_date < today || req.body.start_date > req.body.end_date) {
        res.status(401).json({ error: `Validation survey was failed: ' ${errors.join(', ')}` })
      }
      else {
        const result = await surveyModel.createSurvey(req.body);
        res.status(200).json(result)

      }
    }

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while fetching the survey' });
  }
}


//עדכון 
export async function updateSurvey(req, res) {
  try {
    //הולידציה לא כתובה
    const errors = validateSurvey(req.body)
    if (errors.length > 0) {
      res.status(401).json({ error: `Validation survey was failed: ' ${errors.join(', ')}` })
    }
    {
      const result = await surveyModel.updateSurvey(req.params.id, req.body);
      res.status(200).json(result)
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while fetching the update survey' });
  }

}
//קבלת פרטי סקר
export async function getSurveyByID(req, res) {
  try {
    console.log('in get survey by id')
    const survey = await surveyModel.getSurvey({ id: req.params.id });
    res.status(200).json(survey);
  }
  catch (error) {
    res.status(500).json({ error: `failed ${error}` });
  }
}
//קבלת כל הסקרים
export async function getAllUSurveys(req, res) {
  try {
    const surveys = await surveyModel.getAllUSurveys();
    res.status(200).json(surveys);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: `Server error while fetching the surveys ${error}` });
  }
}
//קבלת כל הסקרים של מנהל מסויים
export async function getSurveyByMenagerID(req, res) {
  try {
    const survey = await surveyModel.getSurvey({ menager_id: req.params.id });
    res.status(200).json(survey);
  }
  catch (error) {
    res.status(500).json({ error: `failed ${error}` });
  }
}
// קבלת הסקרים הפתוחים
export async function getOpenSurveys(req, res) {
  try {
    const survey = await surveyModel.getOpenSurveys();
    res.status(200).json(survey);
  }
  catch (error) {
    res.status(500).json({ error: `failed ${error}` });
  }
}
// קבלת הסקרים הסגורים
export async function getClosedSurveys(req, res) {
  try {
    const survey = await surveyModel.getClosedSurveys();
    res.status(200).json(survey);
  }
  catch (error) {
    res.status(500).json({ error: `failed ${error}` });
  }
}
//מחיקת סקר
export async function deleteSurvey(req, res) {

  try {
    //לבדוק אם הסקר קיים
    const survey=surveyModel.getSurvey({id:req.params.id})
    if(!survey)
      res.status(500).json(survey);
        // לבדוק כאן אם יש לסקר כבר מענה 

    else
    {
      // res.status(200).json(question);
        const questions = await questionSurveyModel.getAllQuestionsInSurvey(req.params.id);
        questions.forEach(question => {
            const result = questionSurveyModel.deleteQuestion(question.id);
            //לבדוק איך זה נראה במחלקה השם של הפונקציה
        });
      result = await surveyModel.deleteSurvey(req.params.id)
      res.status(200).json(result)

    }
  } catch (error) {
    res.status(500).json({ error: `delete survey was faild ${error}` })
  }

 
}

//????קבלת סקרים הכי חדשים
