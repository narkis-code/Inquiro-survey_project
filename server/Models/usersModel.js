import pool from '../db.js'
//יצירת משתמש
export async function createUser(newUser) {
    try {
        const [result] = await pool.query(
        `INSERT INTO users (
        name,email,phone,city,login_date
         ) VALUES (?,?,?,?,?)`,
            [
                newUser.name,
                newUser.email,
                newUser.phone,
                newUser.city,
                newUser.login_date

            ]
        );
        const [resultPassword] = await pool.query(`INSERT INTO passwords (user_id, password_hash)
        VALUES(?,?)`, [result.insertId, newUser.password])
        delete newUser.password
        newUser.id=result.insertId
        console.log(result)
        console.log(newUser)
        return newUser;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
//מחיקת משתמש
export async function deleteUser(id) {
    try {
        const [resultPass] = await pool.query(
            `DELETE FROM passwords WHERE user_id = ?`,
            [id]
          );

        const [result] = await pool.query(
            `DELETE FROM users WHERE id = ?`,
            [id]
        );
        return result.affectedRows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}
//עדכון משתמש
export async function updateUser(id, data) {
    try {
        //לשנות סיסמא?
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
//קבלת פרטי משתמש+ סינונים
export async function getUser(conditionsObj) {
  try {
    const keys = Object.keys(conditionsObj);
    const values = Object.values(conditionsObj);
    const conditions = keys.map(key => `${key} = ?`).join(' AND ');

    const [rows] = await pool.query(
      `SELECT * FROM users WHERE ${conditions}`,
      values
    );

    return rows;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}

//קבלת כל המשתמשים
export async function getAllUsers() {
    try {
        const [rows] = await pool.query(`SELECT * FROM users`)
        return rows;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}

export async function getUserByUserIdAndPassword(email, password) {
    const querySql = `SELECT * 
     FROM users u
     JOIN passwords up 
     ON u.id = up.user_id 
     WHERE u.email= ? AND up.password_hash = ?`;
    try {
        const [rows] = await pool.query(querySql, [email, password]);
        console.log(rows)
        return rows.length > 0 ? rows[0] : null;
    } catch (err) {
        console.error('DB error:', err);
        throw err;
    }
}

export async function getCountUsers() {
    try {
        const [rows] = await pool.query(`SELECT COUNT(*) AS count FROM users`)
    return rows[0].count;
    }
    catch (err) {
        console.error("DB Error:", err.sqlMessage || err.message);
        throw err;
    }
}



