import * as userSurvey from '../Models/userSurveyModel.js';
import * as users from '../Models/usersModel.js';
import * as surveys from '../Models/surveyModel.js';

export async function getAllstat(req, res) {
    try {
   
     const totalSurveys=await surveys.countSurveys();//מחזיר את סך הסקרים
     const activeSurveys=await surveys.countSurveys(true);//מחזיר את סך הסקרים הפעילים
     const totalResponses=await userSurvey.getAllClosedUserSurveyCount();//מחזיר את סך התגובות
     const totalUsers=await users.getCountUsers();//מחזיר את סך משתמשים
   
        res.status(200).json({totalSurveys,activeSurveys,totalResponses,totalUsers});
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: `Server error while fetching the getAllstat surveys ${error}` });
    }
  }