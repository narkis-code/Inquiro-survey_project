import pool from '../db.js'
//יצירת סקר
export async function createSurvey(newSurvey) {
    try {
        const [result] = await pool.query(
            `INSERT INTO survey (
         manager_id, subject, min_users,start_date,end_date, status
         ) VALUES (?,?,?,?)`,
            [
                newSurvey.manager_id,
                newSurvey.subject,
                newSurvey.min_users,
                newSurvey.start_date,
                newSurvey.end_date,
                newSurvey.status
            ]
        );
        return result;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}



//מחיקת סקר-למחוק את כל השאלות שלו!!!!!!!!!!!!!!!!!!!!!!!!!1
export async function deleteSurvey(id) {
    try {
        const [result] = await pool.query(
            `DELETE FROM survey WHERE id = ?`,
            [id]
        );
        return result.affectedRows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
//עדכון סקר
export async function updateSurvey(id, data) {
    try {
        const key = Object.keys(data)[0];
        const value = Object.values(data)[0];

        const sql = `UPDATE survey SET ${key} = ? WHERE id = ? `;
        const values = [value, id];

        const [result] = await pool.query(sql, values);
        return result;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
//קבלת פרטי סקר+ סינונים
export async function getSurvey(atr,val) {
    try {
  const conditions = atr.map(key => `${key} = ?`).join(' AND ');

  const [rows] = await pool.query(`
    SELECT * 
    FROM survey
    WHERE ${conditions}
  `, val);

  return rows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
//קבלת כל הסקרים
export async function getAllUSurveys() {
    try {
        const [rows] = await pool.query(`SELECT * FROM survey`)
        return rows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

//קבלת כל הסקרים הפתוחים
export async function getOpenSurveys() {
    try {
      const [rows] = await pool.query(
        `
        SELECT * 
        FROM survey
        WHERE start_date <= CURDATE()
          AND end_date >= CURDATE()
        `
      );
  
      return rows;
    } catch (err) {
      console.error("DB Error:", err.sqlMessage || err.message);
      throw err;
    }
  }
  
// קבלת הסקרים הסגורים
export async function getClosedSurveys() {
    try {
      const [rows] = await pool.query(
        `
        SELECT * 
        FROM survey
        WHERE NOW() < start_date OR NOW() > end_date
        `
      );
  
      return rows;
    } catch (err) {
      console.error("DB Error:", err.sqlMessage || err.message);
      throw err;
    }
  }
  //קבלת סטטוס סקר

  export async function getStatus(survey_id) {
    try {

  const [rows] = await pool.query(`
    SELECT status 
    FROM survey
    WHERE id=?
  `, survey_id);

  return rows[0].status;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}


//בדיקה האם הסקר נגמר?




