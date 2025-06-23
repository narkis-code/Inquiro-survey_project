import pool from '../db.js'
// CREATE TABLE IF NOT EXISTS user_answer (
//     id INT AUTO_INCREMENT PRIMARY KEY,          
//     survey_id INT,                              
//     answer_option_id INT,                       

//     FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE,
//     FOREIGN KEY (answer_option_id) REFERENCES answer_option(id) ON DELETE CASCADE
// );

//יצירת תשובה של משתמש
export async function createUserAnswer(newAnswer) {
    try {
        const [result] = await pool.query(
        `INSERT INTO user_answer(
         survey_id, answer_option_id
         ) VALUES (?,?)`,
            [
                newAnswer.survey_id,
                newAnswer.answer_option_id,
             
            ]
        );
        return result;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

//עדכון תשובה של משתמש
export async function updateUserAnswer(id, data) {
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
// החזרת תשובה של משתמש
//החזרת כל התשובות של משתמש
//החזרת כל התשובות של שאלה מסויימת
//החזרת כל התשובות
//מחיקת תשובה של משתמש