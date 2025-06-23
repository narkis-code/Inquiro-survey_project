import pool from '../db.js'

// CREATE TABLE IF NOT EXISTS user_survey(
//     user_id INT PRIMARY KEY,          
//     survey_id INT,                    
//     start_date DATE,
//     end_date DATE,
//     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
//     FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
// );
export async function createUserSurvey(userSurveyData) {
  try {
    const query = `
      INSERT INTO user_survey (user_id, survey_id, start_date, end_date) 
      VALUES (?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        start_date = VALUES(start_date),
        end_date = VALUES(end_date)
    `;
    const { user_id, survey_id, start_date, end_date } = userSurveyData;
    const [result] = await db.query(query, [user_id, survey_id, start_date, end_date]);
    return result;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}
export async function getAllSurveyOfUser(user_id) {
  try {
    const query = `
      SELECT * FROM user_survey WHERE user_id = ?
    `;
    const [rows] = await db.query(query, [user_id]);
    return rows;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}
export async function updateUserSurvey(user_id, survey_id, userSurveyData) {
  try {
    const query = `
      UPDATE user_survey 
      SET start_date = ?, end_date = ?
      WHERE user_id = ? AND survey_id = ?
    `;
    const { start_date, end_date } = userSurveyData;
    const [result] = await db.query(query, [start_date, end_date, user_id, survey_id]);
    return result;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}


export async function deleteUserSurvey(user_id,survey_id) {
try {
  const [result] = await pool.query(`DELETE FROM user_survey WHERE user_id = ? AND survey_id= ? `, [user_id,survey_id])
  return result;
    }catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}



