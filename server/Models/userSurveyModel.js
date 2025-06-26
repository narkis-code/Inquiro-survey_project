import pool from '../db.js'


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
export async function getAllUsersSurvey() {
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

//כמות תגובות של משתמש בסקרים
export async function getAllClosedUserSurveyCountOfUser(user_id) {
  try {
    const query = `
      SELECT COUNT(*) as count
      FROM user_survey
      WHERE end_date IS NOT NULL AND user_id = ?
    `;

    const [rows] = await pool.query(query,[user_id]);
    return rows[0].count || 0;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}

//כמות תגובות/סקרים שענו
export async function getAllClosedUserSurveyCount() {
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
