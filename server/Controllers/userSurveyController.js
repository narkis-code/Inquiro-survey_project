import * as user_surveyModel from '../Models/user_surveyModel.js';
import { validateUserInSurvey } from '../tools/validations.js';
export async function createUserInSurvey(req, res) {
try {   
       
       const errors = validateUserInSurvey(req.body);
       if (req.body.end_date != null) {
        errors.push('תאריך סיום חייב להיות null בעת התחלה.');
        }
      if (errors.length > 0) {
         return res.status(400).json({ error: `Validation failed: ${errors.join(', ')}` });
        }
        else 
        {
                const result = await user_surveyModel.createUserSurvey(req.body);
                res.status(200).json(result)
        }
    
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while fetching the user in survey' });
    }
}
//עדכון זמן סופי
export async function updateUserInSurvey(req, res) {
    try {

        const errors = validateUserInSurvey(req.body);
       if (req.body.end_date == null) {
        errors.push('חייב להיות ערך בתאריך סיום');
        }
        if (errors.length > 0) {
          return   res.status(400).json({ error: `Validation user failed: ' ${errors.join(', ')}` })
        }
        {
            const result = await user_surveyModel.updateUserSurvey(req.body);
            res.status(200).json(result)
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error while fetching the users in survey' });
    }

}

export async function deleteUserInSurvey(req, res) {

    try {
         if (req.body.end_date != null) {
          return res.status(400).json({ error: `Validation failed: אי אפשר למחוק סקר סגור `});
        }
       else {
        result = await user_surveyModel.deleteUserSurvey(req.params.id)
        res.status(200).json(result)
        }
    } catch (error) {
        res.status(500).json({ error: `delete survey in user was faild ${error}` })
    }
}

//להחזיר את כל הסקרים הפתוחים
export async function getAllOpenSurveyCount(id_survey) {

    try {
        result = await user_surveyModel.getAllOpenSurveyCount(id_survey)
        res.status(200).json(result)
       
    } catch (error) {
        res.status(500).json({ error: `getAllOpenSurveyCount was faild ${error}` })
    }
}


