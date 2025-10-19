import * as surveyModel from '../Models/surveyModel.js';
import * as questionSurveyModel from '../Models/questionSurveyModel.js';
//יצירת סקר
export async function createSurvey(req, res) {
  try {
 //לבדוק בדיקת תקינות
    // const errors = validateSurvey(req)
    // if (errors.length > 0) {
    //   res.status(401).json({ error: `Validation create survey was failed: ' ${errors.join(', ')}` })
    // }
    const manager_id=req.id;
    const result = await surveyModel.createSurvey(manager_id,req.body);
    res.status(201).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error while creating the survey' });
  }
}

//עדכון 
export async function updateSurvey(req, res) {
  try {
    
    //הולידציה לא כתובה
    // const errors = validateSurvey(req)
    // if (errors.length > 0) {
    //   res.status(401).json({ error: `Validation survey was failed: ' ${errors.join(', ')}` })
    // }
   delete req.body.survey_id
    const result = await surveyModel.updateSurvey(req.params.id,req.body);

    if (!result.updated) {
      return res.status(404).json({ error: result.reason});
    }

    res.status(200).json({ message: "Survey updated successfully" });
  } 
    catch (error) {
    res.status(500).json({ error:`Server error while updating the survey ${error?.message || error}` });
  }
}

//קבלת פרטי סקר
export async function getSurveyByID(req, res) {
  try {
    console.log('in get survey by id')
    const survey = await surveyModel.getSurvey({ id: req.id});
    res.status(200).json(survey);
  }
  catch (error) {
    res.status(500).json({ error: `failed ${error?.message || error}` });
  }
}

//קבלת כל הסקרים שהם לא טיוטה בשלבים עבור המשתמש
 export async function getAllValidSurveys(req, res) {
  try {
    const limit = 4;
    const page = parseInt(req.query.page) || 1; // אם לא נשלח page – נניח עמוד 1
    const offset = (page - 1) * limit;

    const surveys = await surveyModel.getAllValidSurveys(limit,offset);
  
    if (page === 1) {
      const totalCount = await surveyModel.countSurveys({ onlyNonDraft: true});
      const totalPages = Math.ceil(totalCount / limit);
      // מחזירים בעמוד הראשון גם את סך הדפים
      res.status(200).json({ surveys, totalCount, totalPages });
    } else {
      // בעמודים אחרים מחזירים רק את הרשימה
      res.status(200).json({ surveys });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: `Server error while fetching the surveys ${error}` });
  }
}

//קבלת כל הסקרים של מנהל מסויים בשלבים
export async function getSurveyByManagerID(req, res) {
  try {
    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const offset = (page - 1) * limit;
    const userId=req.id;
    const surveys = await surveyModel.getSurveyByManagerID(
      userId,
      limit,
      offset
    );
     console.log(surveys)
      res.status(200).json(surveys);
    
  } catch (error) {
    res.status(500).json({ error: `failed ${error}` });
  }
}

//  בשלבים: קבלת הסקרים לפי חיפוש
export async function getSearchSurveyByManager(req, res) {
   try {
    const limit = 10;
    const page = parseInt(req.query.page) || 1;
    const offset = (page - 1) * limit;
    const query = req.query.query || "";
    const userId=req.id;
    const surveys = await surveyModel.getSearchSurveyByManager( userId,query, limit, offset );
    console.log(result)
      res.status(200).json(surveys);
  } catch (error) {
    res.status(500).json({ error: `failed ${error}` });
  }
}
//להשתמש ON DELETE CASCADE ?

// מחיקת סקר
export async function deleteSurvey(req, res) {
  try {
    // בדיקת קיום הסקר
    const survey = await surveyModel.getSurvey({ id: req.params.id});

    if (!survey || survey.length === 0) {
      return res.status(404).json({ error: 'Survey not found' });
    }
//ידני או ON DELETE CASCADE
    
    // בדיקה אם יש לסקר שאלות
   const questions = await questionSurveyModel.getAllQuestionsInSurvey(req.params.id);
    // מחיקת השאלות של הסקר
    for (const question of questions) {
      await questionSurveyModel.deleteQuestion(question.id,req.params.id);
    }

    // מחיקת הסקר עצמו
    const result = await surveyModel.deleteSurvey(req.params.id);

    return res.status(200).json({ message: 'Survey and its questions deleted', result });
  } catch (error) {
    console.error("Error deleting survey:", error);
    res.status(500).json({ error: `Delete survey failed: ${error.message || error}` });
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
