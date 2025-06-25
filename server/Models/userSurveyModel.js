import pool from '../db.js'


// CREATE TABLE IF NOT EXISTS user_survey(
//     user_id INT PRIMARY KEY,          
//     survey_id INT,                    
//     start_date DATE,
//     end_date DATE,
//     FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
//     FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
// );
//יוצר ענית סקר עי משתמש
export async function createUserSurvey(userSurveyData) {
  try {
    const query = `
      INSERT INTO user_survey (user_id, survey_id, start_date, end_date)
      VALUES (?, ?, ?, ?)`;
    const { user_id, survey_id, start_date, end_date } = userSurveyData;
    const [result] = await pool.query(query, [user_id, survey_id, start_date, end_date]);
    return result;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}
//?????????
export async function getAllSurvey() {
  try {
    const query = `
      SELECT * FROM user_survey
    `;
    const [rows] = await pool.query(query);
    return rows;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}
// את זמן סיום סקר מעדכן
export async function updateUserSurvey(user_id, survey_id, end_date) {
  try {
    const query = `
      UPDATE user_survey
      SET  end_date = ?
      WHERE user_id = ? AND survey_id = ?
    `;
    // const { start_date, end_date } = userSurveyData;
    const [result] = await pool.query(query, [end_date, user_id, survey_id]);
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


//כמות תגובות/סקרים שענו
export async function getAllClosedSurveyCount() {
  try {
    const query = `
      SELECT COUNT(*) as count
      FROM user_survey
      WHERE end_date IS NOT NULL
    `;
    const [rows] = await pool.query(query);
    return rows[0].count || 0;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}
