import pool from '../db.js';


export async function getAllQuestionsSurvey(conditionsObj) {
  try {
    const keys = Object.keys(conditionsObj);
    const values = Object.values(conditionsObj);
    const conditions = keys.map(key => `${key} = ?`).join(' AND ');

    const [rows] = await pool.query(
      `SELECT * FROM question_survey WHERE ${conditions}`,
      values
    );

    return rows;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}
export async function getAllQuestionsInSurvey(survey_id) {
    try {
        const querySql = `SELECT * FROM question_survey WHERE survey_id = ?`;
        const [result] = await DB.query(querySql, survey_id);
        return result;
    } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
export async function getQuestionSurveyById(id) {
    try {

    const [rows] = await pool.query(`
    SELECT * 
    FROM question_survey
    WHERE id=?`,
            [id])
        return rows[0];
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
export async function createQuestion(questionData) {
    try {
        const query = 'INSERT INTO question_survey (survey_id, description,required) VALUES (?, ?, ?)';
        const { survey_id, description } = questionData;
        const [result] = await db.query(query, [survey_id, description, required]);
        return result;
    } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

export async function updateQuestion(id, questionData) {
    try {
        const query = 'UPDATE question_survey SET description = ?,  required = ? WHERE id = ? AND survey_id= ?';
        const { survey_id, description, required } = questionData;
        const [result] = await db.query(query, [description, required, id, survey_id]);
        return result;
    } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

export async function deleteQuestion(id, survey_id) {
    try {
        const [result] = await pool.query(`DELETE FROM question_survey WHERE (id = ? AND survey_id= ? )`, [id, survey_id])
        return result;
    } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
