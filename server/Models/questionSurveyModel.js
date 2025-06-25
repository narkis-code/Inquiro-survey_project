import pool from '../db.js';

// CREATE TABLE IF NOT EXISTS question_survey (
//     id INT AUTO_INCREMENT PRIMARY KEY,
//     survey_id INT,
//     description VARCHAR(255),
//     required BOOLEAN NOT NULL DEFAULT FALSE,
//     FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
// );

//יוצר שאלה
export async function createQuestion(questionData) {
    try {
    const { survey_id, description,required} = questionData;
    const query = 'INSERT INTO question_survey (survey_id, description,required) VALUES (?, ?, ?)';
    const [result] = await pool.query(query, [survey_id, description,required]);
    return result;
    } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

//מחזיר את כל השאלות
export async function getAllQuestionsSurvey() {
     try {
           const [result] = await pool.query(`SELECT * FROM question_survey`)
            return result;
        } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
       }
}
//מחזיר את כל השאלות בסקר מסוים
export async function getAllQuestionsInSurvey(survey_id) {
     try {
           const [result] = await pool.query(`SELECT * FROM question_survey WHERE survey_id = ?`,[survey_id])
            return result;
        } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
       }
}
//מחזיר שאלה מסוימת 
export async function getQuestionSurveyById(id) {
    try {

        const [result] = await pool.query(`
    SELECT * 
    FROM question_survey
    WHERE id=?`,
            [id])
        return result[0];
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
//לעדכן שאלה
export async function updateQuestionSurvey(id,questionData) {
    try {
    const query = 'UPDATE question_survey SET description = ?, required = ? WHERE id = ? AND survey_id= ?';
    const {survey_id, description ,required } = questionData;
    const [result] = await pool.query(query, [description,required, id, survey_id]);
    return result;
    } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
} 
//למחוק שאלה
export async function deleteQuestion(id,survey_id) {
try {
  const [result] = await pool.query(`DELETE FROM question_survey WHERE (id = ? AND survey_id= ? )`, [id,survey_id])
  return result;
    }catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

