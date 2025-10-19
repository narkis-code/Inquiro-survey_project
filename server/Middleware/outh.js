import jwt from 'jsonwebtoken';
const secretKey = process.env.SECRETKEY || '123456';
import * as surveyModel from '../Models/surveyModel.js';


export function verifyToken(req, res, next) {


  const authHeader = req.header('Authorization');
  const token = authHeader && authHeader.split(' ')[1]; // חותך את "Bearer"


  if (!token) return res.status(403).json({ error: 'Access denied' });

  try {
    const decoded = jwt.verify(token, secretKey);
    console.log(decoded);
    req.id = decoded.id;
    req.email = decoded.email;
    next();

  } catch (error) {
    console.log(error);
    res.status(401).json({ error: 'Invalid token' });
  }
};

export function generateToken(id, email) {
  const token = jwt.sign({ id, email }, secretKey, {
    expiresIn: '5h'
  });
  console.log(token)
  return token;
}


export async function isSurveyOwner(req, res, next) {
  try {
    const thisSurvey = await surveyModel.getSurvey({ id: req.body.survey_id })
        console.log(thisSurvey,"llllll")

  
    if (!thisSurvey|| !thisSurvey.length || !thisSurvey[0].manager_id) {
      return res.status(400).json({ error: 'manager_id is required' });
    }

    if (req.id != thisSurvey[0].manager_id) {
      return res.status(403).json({ error: 'Access denied: Not the survey owner' });
    }
  }
  catch (err) {
    console.log(err)
    return res.status(500).json({ error: 'faild to get the survey' });
  }


  next();
}
export async function isNotSurveyOwner(req, res, next) {
  try {
    const thisSurvey = await surveyModel.getSurvey({ manager_id: req.id })
    console.log(thisSurvey.manager_id, req.id, "QQQQQQQQQ");
    console.log(thisSurvey)
    if (!thisSurvey||!thisSurvey[0]) {
      return res.status(400).json({ error: 'manager_id is required' });
    }

    if (req.id === thisSurvey[0].manager_id) {
      return res.status(403).json({ error: 'Access denied:  the survey owner' });
    }
  }
  catch (err) {
    console.log(err)
    return res.status(500).json({ error: 'faild to get the survey' });
  }


  next();
}
