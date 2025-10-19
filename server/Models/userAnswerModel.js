import pool from '../db.js'



export async function createUserAnswers(userAnswers) {
    try {
        if (!Array.isArray(userAnswers) || userAnswers.length === 0) {
            throw new Error("No answers provided");
        }

        const values = userAnswers.map(ans => [ans.question_id, ans.answer_id]);
        console.log(values)
        const [result] = await pool.query(
            `INSERT INTO user_answer (question_id, answer_option_id) VALUES ?`,
            [values]
        );

        return result;
    } catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}







// החזרת תשובה לפי id
export async function getUserAnswerById(id) {
  const [rows] = await pool.query('SELECT * FROM user_answer WHERE id = ?', [id]);
  return rows[0];
}

// החזרת כל התשובות של משתמש
export async function getUserAnswersByUserId(user_id) {
  const [rows] = await pool.query('SELECT * FROM user_answer WHERE user_id = ?', [user_id]);
  return rows;
}

// החזרת כל התשובות לשאלה מסוימת
export async function getAnswersByQuestionId(question_id) {
  const [rows] = await pool.query('SELECT * FROM user_answer WHERE question_id = ?', [question_id]);
  return rows;
}

// החזרת כל התשובות
export async function getAllUserAnswers() {
  const [rows] = await pool.query('SELECT * FROM user_answer');
  return rows;
}

// מחיקת תשובה לפי id
export async function deleteUserAnswerById(id) {
  const [result] = await pool.query('DELETE FROM user_answer WHERE id = ?', [id]);
  return result;
}


