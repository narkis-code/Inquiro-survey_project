// import pool from '../db.js'
// const MAX_ANSWERS = 10;
// //קבלת כל התשובות של שאלה בסקר
// export async function getAllAnswerOptions(survey_id) {
//     const [rows] = await pool.query(`
//     SELECT * 
//     FROM answer_options
//     WHERE survey_id=?`,
//         [survey_id])
//     return rows || [];
// }
// //קבלת תשובה
// export async function getAnswerOptionById(id) {
//     try {

//         const [rows] = await pool.query(`
//     SELECT * 
//     FROM answer_options
//     WHERE id=?`,
//             [id])
//         return rows[0];
//     }
//     catch (err) {
//         console.error("DB Error:", err.sqlMessage || err.message);
//         throw err;
//     }
// }

// //קבלת כל התשובות של שאלה
// export async function getAnswerOptionByQuestionID(question_id) {
//     try {

//         const [rows] = await pool.query(`
//     SELECT * 
//     FROM answer_options
//     WHERE question_id=?`,
//             [question_id])
//         return rows;
//     }
//     catch (err) {
//         console.error("DB Error:", err.sqlMessage || err.message);
//         throw err;
//     }
// }

// //עדכון תשובה
// // לחשוב: אולי לעשות משהו דינאמי על הרבה פריטים וגם לחשוב על פונקציות גלובליות
// export async function updateAnswerOption(id, data) {
//     try {

//         const key = Object.keys(data)[0];
//         const value = Object.values(data)[0];

//         const sql = `UPDATE answer_options SET ${key} = ? WHERE id = ? `;
//         const values = [value, id];

//         const [result] = await pool.query(sql, values);
//         return result;
//     }
//     catch (err) {
//         console.error("DB Error:", err.sqlMessage || err.message);
//         throw err;
//     }
// }

// //מחיקת תשובה
// export async function deleteAnswerOption(id) {
//     try {

//         const [result] = await pool.query(
//             `DELETE FROM answer_options WHERE id = ?`,
//             [id]
//         );
//         return result.affectedRows;
//     }
//     catch (err) {
//         console.error("DB Error:", err.sqlMessage || err.message);
//         throw err;
//     }
// }
// //יצירת תשובה
// export async function createAnswerOption(answer_option) {
//     try {
//         if (isMaxQuestions(answer_option.survey_id)) {
//             const [result] = await pool.query(
//                 `INSERT INTO answer_options (
//   survey_id, description
// ) VALUES (?, ?)`,
//                 [
//                     answer_option.survey_id,
//                     answer_option.description
//                 ]

//             );

//             return result;
//         }
//         else {
//             console.error("MAX_ANSWERS Error:");
//             throw "MAX_ANSWERS Error:"
//         }
//     }
//     catch (err) {
//         console.error("DB Error:", err.sqlMessage || err.message);
//         throw err;
//     }
// }
// //בדיקהת מקסימום תשובות
// export async function isMaxAnswers(survey_id) {
//     try {

//         const answers = await getAll_answer_options(survey_id);
//         if (answers.lengh > MAX_ANSWERS)
//             return false;
//         return true;
//     }
//     catch (err) {
//         console.error("DB Error:", err.sqlMessage || err.message);
//         throw err;
//     }
// }


import pool from '../db.js'
const MAX_ANSWERS = 10;
//קבלת כל התשובות של שאלה בסקר
export async function getAllAnswerOptions() {
    const [rows] = await pool.query(`
    SELECT * 
    FROM answer_options `)
       
    return rows || [];
}

export async function getAnswerOption(conditionsObj) {
     try {
    const keys = Object.keys(conditionsObj);
    const values = Object.values(conditionsObj);
    const conditions = keys.map(key => `${key} = ?`).join(' AND ');

    const [rows] = await pool.query(
      `SELECT * FROM answer_options WHERE ${conditions}`,
      values
    );

    return rows;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}
//קבלת תשובה
export async function getAnswerOptionById(id) {
    try {

        const [rows] = await pool.query(`
    SELECT * 
    FROM answer_options
    WHERE id=?`,
            [id])
        return rows[0];
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

//קבלת כל התשובות של שאלה
export async function getAnswerOptionByQuestionID(question_id) {
    try {

        const [rows] = await pool.query(`
    SELECT * 
    FROM answer_options
    WHERE question_id=?`,
            [question_id])
        return rows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

//עדכון תשובה
// לחשוב: אולי לעשות משהו דינאמי על הרבה פריטים וגם לחשוב על פונקציות גלובליות
export async function updateAnswerOption(id, data) {
  try {
    const keys = Object.keys(data);
    if (keys.length === 0) {
      throw new Error("No fields provided for update");
    }

    const setClause = keys.map(key => `${key} = ?`).join(", ");
    const values = [...keys.map(key => data[key]), id];

    const sql = `UPDATE answer_options SET ${setClause} WHERE id = ?`;
    const [result] = await pool.query(sql, values);
    return result;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}


//מחיקת תשובה
export async function deleteAnswerOption(id) {
    try {

        const [result] = await pool.query(
            `DELETE FROM answer_options WHERE id = ?`,
            [id]
        );
        return result.affectedRows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

export async function deleteAllAnswerOption(question_id) {
    try {
        const [result] = await pool.query(
            `DELETE FROM answer_options WHERE question_id = ?`,
            [question_id]
        );
        return result.affectedRows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
// יצירת תשובה
export async function createAnswerOption(answer_option) {
  try {
    if (await isMaxAnswers(answer_option.question_id)) {
      const [result] = await pool.query(
        `INSERT INTO answer_options (question_id, answer_option) VALUES (?, ?)`,
        [answer_option.question_id, answer_option.answer_option]
      );
      return result;
    } else {
      return null; 
    }
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}


// בדיקת מקסימום תשובות לשאלה
export async function isMaxAnswers(question_id) {
  try {
    const answers = await getAnswerOptionByQuestionID(question_id);
    return answers.length < MAX_ANSWERS;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}






