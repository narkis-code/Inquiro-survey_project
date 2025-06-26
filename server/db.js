
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import fs from 'fs/promises';


dotenv.config();

const pool = mysql.createPool({
  host:process.env.MYSQL_HOST,
  user:process.env.MYSQL_USER,
  password:process.env.MYSQL_PASSWORD,
  database:process.env.MYSQL_DATABASE
});
// async function initializeDB() {

//   try {
   
//     console.log("חיבור למסד הנתונים הצליח!");

//     const sql = await fs.readFile('database_structure.sql', 'utf8');

//     await pool.query(sql);

//     console.log("מסד הנתונים אותחל בהצלחה.");
//   await pool.end()

//   } catch (err) {

//     console.error("שגיאה:", err.message);
//   }
  
// }

// initializeDB();

export default pool;
