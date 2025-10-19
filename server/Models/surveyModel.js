




import pool from '../db.js'
import { formatDateToMySQL } from '../tools/date.js';
//יצירת סקר
export async function createSurvey(manager_id, newSurvey) {
  console.log(manager_id,'bbb')
  try {

    const [result] = await pool.query(
      `INSERT INTO survey (
    manager_id, subject, min_users, start_date, end_date, status
  ) VALUES (?,?,?,?,?,?)`,
      [
        manager_id,
        newSurvey.subject,
        newSurvey.min_users,
        formatDateToMySQL(new Date()),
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

export async function getAllValidSurveys(limit, offset) {
  try {

    const [surveys] = await pool.query(
      `SELECT s.*, 
      (
      SELECT COUNT(*) 
      FROM user_survey us 
      WHERE us.survey_id = s.id AND us.end_date IS NOT NULL
      ) AS answersCount
      FROM survey s
      WHERE s.status != ?
      ORDER BY s.start_date DESC, s.id DESC LIMIT ? OFFSET ?`,
      ["draft", limit, offset]
    );

    return surveys;

  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}


export async function getSurveyByManagerID(manager_id, limit, offset) {
  try {
    const [surveys] = await pool.query(
      `SELECT *,
  (
    SELECT COUNT(*) 
    FROM user_survey us 
    WHERE us.survey_id = s.id AND us.end_date IS NOT NULL
  ) AS answersCount,
  (
    SELECT COUNT(*) 
    FROM question_survey qs 
    WHERE qs.survey_id = s.id
  ) AS questionsCount
FROM survey s
WHERE manager_id = ?
ORDER BY start_date DESC
LIMIT ? OFFSET ?
`,
      [manager_id, limit, offset]
    );

    return surveys;

  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}

export async function getSearchSurveyByManager(manager_id, searchTerm, limit = 10, offset = 0) {
  try {
    const [surveys] = await pool.query(
      `SELECT *,
  (
    SELECT COUNT(*) 
    FROM user_survey us 
    WHERE us.survey_id = s.id AND us.end_date IS NOT NULL
  ) AS answersCount,
  (
    SELECT COUNT(*) 
    FROM question_survey qs 
    WHERE qs.survey_id = s.id
  ) AS questionsCount
FROM survey s
WHERE manager_id = ?
  AND LOWER(subject) LIKE CONCAT('%', LOWER(?), '%')
ORDER BY start_date DESC
LIMIT ? OFFSET ?
`,
      [manager_id, searchTerm, limit, offset]
    );
    return surveys;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}

// פונקציה גמישה לספירת סקרים
export async function countSurveys(onlyNonDraft = false) {
  try {
    let query = `SELECT COUNT(*) as count FROM survey`;

    // אם רוצים רק סקרים שאינם טיוטה
    if (onlyNonDraft) {
      query += ` WHERE  status != 'draft' `;
    }
    const [result] = await pool.query(query);
    return result[0].count;

  } catch (err) {
    console.error("DB Count Error:", err.sqlMessage || err.message);
    throw err;
  }
}



export async function getStatus(survey_id) {
  try {

    const [rows] = await pool.query(`
    SELECT status 
    FROM survey
    WHERE id=?
  `, survey_id);

    return rows[0]?.status;
  }
  catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}




// מחזיר את סטטוס הסקר לפי answer_option_id
export async function getSurveyStatusByAnswerOptionId(answerOptionId) {
  const [rows] = await pool.query(`
        SELECT s.status
        FROM answer_options ao
        JOIN question_survey qs ON ao.question_id = qs.id
        JOIN survey s ON qs.survey_id = s.id
        WHERE ao.id = ?
    `, [answerOptionId]);

  return rows[0]?.status;
}

// מחזיר את סטטוס הסקר לפי question_id
export async function getSurveyStatusByQuestionId(questionId) {
  const [rows] = await pool.query(`
        SELECT s.status
        FROM question_survey qs
        JOIN survey s ON qs.survey_id = s.id
        WHERE qs.id = ?
    `, [questionId]);

  return rows[0]?.status;
}
