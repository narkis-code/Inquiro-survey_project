import * as userSurveyModel from '../Models/userSurveyModel.js';
import * as surveyModel from '../Models/surveyModel.js';
import { validateUserInSurvey } from '../tools/validations.js';
import { formatDateToMySQL } from '../tools/date.js'


//סך תגובות במערכת
export async function getAllClosedUserSurveyCount(req, res) {
    try {
        const result = await userSurveyModel.getAllClosedUserSurveyCount();

        res.status(200).json({ count: result });
    } catch (error) {
        res.status(500).json({ error: `getAllClosedUserSurveyCount was failed: ${error}` });
    }
}

//סך תגובות של סקר מסויים
// export async function getCountUserSurveyOfSurvey(req, res) {
//     try {

//         const result = await userSurveyModel.getCountUserSurveyOfSurvey(req.params.survey_id);
//         res.status(200).json({ count: result });  

//     } catch (error) {
//         res.status(500).json({ error: `getCountUserSurveyOfSurvey was failed: ${error}` });
//     }
// }

//סך תגובות של משתמש מסוים במערכת
export async function getAllClosedUserSurveyCountOfUser(req, res) {
    try {

        const result = await userSurveyModel.getAllClosedUserSurveyCountOfUser(req.params.user_id);
        res.status(200).json({ count: result });

    } catch (error) {
        res.status(500).json({ error: `getAllClosedUserSurveyCountOfUser was failed: ${error}` });
    }
}

export async function createUserInSurvey(req, res) {
    try {
        const status = await surveyModel.getStatus(req.body.survey_id);
        console.log(status)
        if (status != 'active') {
            return res.status(400).json({ error: "Survey is not active" });
        }
        console.log(req.id,"createUserInSurvey -id")
        const endDate = await userSurveyModel.getEndDateUserSurvey(req.id, req.body.survey_id)
        if (endDate && endDate != null && endDate.end_date) {
            res.status(400).json({ error: `user already answered this survey` });

        }
        else {
            req.body.start_date = formatDateToMySQL(new Date())
            const result = await userSurveyModel.upsertUserSurvey(req.body, req.id);
            res.status(200).json(result);
        }


    } catch (error) {
        res.status(500).json({ error: `Server error while fetching the user in survey ${error}` });
    }
}

//עדכון זמן סופי
export async function updateUserInSurvey(req, res) {
    try {
        const user_id = req.id;
        const survey_id = req.params.survey_id;
        const end_date = req.body.end_date;
        const start_date = req.body.start_date;
        const userSurvey = { user_id: user_id, survey_id: survey_id, start_date: start_date, end_date: end_date }
        const errors = validateUserInSurvey(userSurvey);
        const status =await surveyModel.getStatus(req.body.survey_id);
        console.log(status)
        if (status != 'active') {
            return res.status(400).json({ error: "Survey is not active" });
        }
        if (errors.length > 0) {
            return res.status(400).json({ error: `Validation user failed: ' ${errors.join(', ')}` })
        }
        {
            const result = await userSurveyModel.updateUserSurvey(user_id, survey_id, end_date);
            res.status(200).json(result)
        }
    } catch (error) {
        res.status(500).json({ error: `Server error while fetching the users in survey ${error}` });
    }


}

export async function deleteUserInSurvey(req, res) {

    try {
        //  Date now=Date.today;
        // if (req.body.end_date !=null) {
        // return res.status(400).json({ error: `Validation failed: אי אפשר למחוק סקר סגור `});
        //  }
        // else {
        const result = await userSurveyModel.deleteUserSurvey(req.params.user_id, req.params.survey_id)
        res.status(200).json(result)
        //  }
    } catch (error) {
        res.status(500).json({ error: `delete survey in user was faild ${error}` })
    }
}

export async function getEndDateUserSurvey(req, res) {
    try {
        const result = await userSurveyModel.getEndDateUserSurvey(req.id, req.body.survey_id);
        res.status(200).json(result)
    }
    //  }
    catch (error) {
        res.status(500).json({ error: `faild ${error}` })
    }
}





