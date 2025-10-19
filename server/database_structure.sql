CREATE DATABASE IF NOT EXISTS project_survey;
USE project_survey;

-- טבלת משתמשים
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(50),
    city VARCHAR(100),
    login_date DATE
);

INSERT IGNORE INTO users (id, name, email, phone, city, login_date) VALUES
(1, 'דנה לוי', 'dana.levi@example.com', '050-1234567', 'תל אביב', '2025-06-14'),
(2, 'יוסי כהן', 'yossi.cohen@example.com', '052-9876543', 'חיפה', '2025-06-12'),
(3, 'שרה פרץ', 'sara.peretz@example.com', '053-5678910', 'ירושלים', '2025-06-10'),
(4, 'אבי רוזן', 'avi.rozen@example.com', '054-4567891', 'באר שבע', '2025-06-13'),
(5, 'רון נוימן', 'ron.neuman@example.com', '055-1112222', 'ראשון לציון', '2025-06-08'),
(6, 'נועה דביר', 'noa.dvir@example.com', '050-3334444', 'פתח תקווה', '2025-06-11'),
(7, 'מיכל עוז', 'michal.oz@example.com', '052-9998888', 'נתניה', '2025-06-09'),
(8, 'אלי סבן', 'eli.saban@example.com', '053-7776666', 'חולון', '2025-06-15'),
(9, 'טל יעקובי', 'tal.yakobi@example.com', '054-2223333', 'אשדוד', '2025-06-13'),
(10, 'יעל קליין', 'yael.klein@example.com', '055-4445555', 'הרצליה', '2025-06-07');

-- טבלת סקרים
CREATE TABLE IF NOT EXISTS survey (
    id INT AUTO_INCREMENT PRIMARY KEY,
    manager_id int,
    subject VARCHAR(100),
    min_users INT UNSIGNED,
    start_date DATE,
    end_date DATE, 
    status VARCHAR(10),
    FOREIGN KEY (manager_id) REFERENCES users(id) ON DELETE CASCADE
);

INSERT IGNORE INTO survey (id, manager_id, subject, min_users, start_date, end_date, status) VALUES
(1, 1, 'סקר שביעות רצון לקוחות', 10, '2025-06-01', '2025-06-30', 'active'),
(2, 2, 'סקר חווית קנייה', 5, '2025-06-05', '2025-06-20', 'active'),
(3, 3, 'בדיקת מוצר חדש', 8, '2025-06-10', '2025-06-25', 'active');

-- שאלות לסקרים
CREATE TABLE IF NOT EXISTS question_survey (
    id INT AUTO_INCREMENT PRIMARY KEY,
    survey_id INT,
    description VARCHAR(255),
    required BOOLEAN NOT NULL DEFAULT FALSE,
    FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
);

INSERT IGNORE INTO question_survey (id, survey_id, description, required) VALUES
(1, 1, 'עד כמה היית מרוצה מהשירות שקיבלת?', TRUE),
(2, 1, 'האם תמליץ עלינו לחבריך?', TRUE),
(3, 2, 'איך היית מדרג את איכות המוצר?', TRUE),
(4, 2, 'האם המחיר הוגן לדעתך?', FALSE),
(5, 3, 'האם העיצוב מושך בעיניך?', TRUE),
(6, 3, 'האם תשתמש במוצר שוב?', TRUE);

-- אפשרויות תשובה לשאלות
CREATE TABLE IF NOT EXISTS answer_options (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_id INT,                             
    answer_option VARCHAR(50),                  
    FOREIGN KEY (question_id) REFERENCES question_survey(id) ON DELETE CASCADE
);

INSERT IGNORE INTO answer_options (id, question_id, answer_option) VALUES
(1, 1, '1 - גרוע'),
(2, 1, '2 - לא מספק'),
(3, 1, '3 - סביר'),
(4, 1, '4 - טוב'),
(5, 1, '5 - מצוין'),
(6, 2, 'כן'),
(7, 2, 'לא'),
(8, 2, 'אולי'),
(9, 3, '1 - גרוע'),
(10, 3, '2 - לא מספק'),
(11, 3, '3 - סביר'),
(12, 3, '4 - טוב'),
(13, 3, '5 - מצוין'),
(14, 4, 'כן'),
(15, 4, 'לא'),
(16, 5, 'כן'),
(17, 5, 'לא'),
(18, 6, 'בהחלט'),
(19, 6, 'לא בטוח'),
(20, 6, 'לא');

-- טבלת התחלת סקרים ע"י משתמשים
export async function createUserSurvey(userSurveyData) {
  try {
    const query = `
      INSERT INTO user_survey (user_id, survey_id, start_date, end_date)
      VALUES (?, ?, ?, ?)`;
    const { user_id, survey_id, start_date, end_date } = userSurveyData;
    const [result] = await pool.query(query, [user_id, survey_id, start_date, end_date]);
    return result.insertId;
  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}

INSERT IGNORE INTO user_survey (user_id, survey_id, start_date, end_date) VALUES
(3, 1, '2025-06-10 10:00:00', '2025-06-10 10:30:00'),
(4, 1, '2025-06-12 09:15:00', '2025-06-12 09:45:00'),
(3, 2, '2025-06-11 14:00:00', '2025-06-11 14:30:00'),
(5, 3, '2025-06-13 15:00:00', NULL);

-- תשובות של משתמשים
CREATE TABLE IF NOT EXISTS user_answer (
    id INT AUTO_INCREMENT PRIMARY KEY,          
    question_id INT,                             
    answer_option_id INT,                       
    FOREIGN KEY (question_id) REFERENCES question_survey(id) ON DELETE CASCADE,
    FOREIGN KEY (answer_option_id) REFERENCES answer_options(id) ON DELETE CASCADE
);

INSERT IGNORE INTO user_answer (question_id, answer_option_id) VALUES
(1, 4),
(2, 6),
(3, 12),
(5, 16),
(6, 18);

-- סיסמאות משתמשים
CREATE TABLE IF NOT EXISTS passwords (
    user_id INT PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL,
    last_changed DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

INSERT IGNORE INTO passwords (user_id, password_hash) VALUES
(1, '5e884898da28047151d0e56f8dc62927'),
(2, '6cf615d5c58005e2c6a30df1a5c2b77a'),
(3, '3f79bb7b435b05321651daefd374cd21'),
(4, '4a7d1ed414474e4033ac29ccb8653d9b'),
(5, '25f9e794323b453885f5181f1b624d0b'),
(6, '5d41402abc4b2a76b9719d911017c592'),
(7, '098f6bcd4621d373cade4e832627b4f6'),
(8, 'e99a18c428cb38d5f260853678922e03'),
(9, '5f4dcc3b5aa765d61d8327deb882cf99'),
(10, '202cb962ac59075b964b07152d234b70');
