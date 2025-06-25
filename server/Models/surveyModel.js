import pool from '../db.js'
//יצירת סקר
export async function createSurvey(newSurvey) {
    try {

        const [result] = await pool.query(
  `INSERT INTO survey (
    manager_id, subject, min_users, start_date, end_date, status
  ) VALUES (?,?,?,?,?,?)`,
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
export async function updateSurvey(id, data) {
  try {
    console.log("Received data:", data);

    const forbiddenFields = ['id', 'manager_id'];

    // סינון שדות שאסור לעדכן
    const updateData = {};
    for (const key in data) {
      if (!forbiddenFields.includes(key)) {
        updateData[key] = data[key];
      }
    }

    const keys = Object.keys(updateData);
    if (keys.length === 0) {
      throw new Error("No valid fields provided for update");
    }

    const setClauses = [];
    const values = [];

    keys.forEach(key => {
      setClauses.push(`\`${key}\` = ?`);
      if (key === 'start_date' || key === 'end_date') {
        values.push(formatDateForSQL(updateData[key]));
      } else {
        values.push(updateData[key]);
      }
    });

    // מוסיפים את התנאים ל־WHERE
    values.push(id);

    const sql = `UPDATE survey SET ${setClauses.join(', ')} WHERE id = ?`;

    const [result] = await pool.query(sql, values);

    return {
      updated: result.affectedRows > 0,
      reason: result.affectedRows === 0 ? "Survey not found or not owned by this manager" : undefined
    };

  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}

function formatDateForSQL(isoDate) {
  if (!isoDate) return null;
  return isoDate.split('T')[0];
}



//קבלת פרטי סקר+ סינונים
export async function getSurvey(filterObj) {
    try {
        const keys = Object.keys(filterObj);
        const values = Object.values(filterObj);
        const conditions = keys.map(key => `${key} = ?`).join(' AND ');

        const [rows] = await pool.query(`
            SELECT * 
            FROM survey
            WHERE ${conditions}
        `, values);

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

  return rows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}


//בדיקה האם הסקר נגמר?




