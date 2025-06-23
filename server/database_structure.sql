
CREATE DATABASE IF NOT EXISTS project_survey;
USE project_survey;
-- //משתמשים
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(50),
    city VARCHAR(100),
    login_date DATE

);
-- סקר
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
-- שאלה בסקר
CREATE TABLE IF NOT EXISTS question_survey (
    id INT AUTO_INCREMENT PRIMARY KEY,
    survey_id INT,
    description VARCHAR(255),
    required BOOLEAN NOT NULL DEFAULT FALSE,
    FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
);
-- אופציה לשאלה בסקר
CREATE TABLE IF NOT EXISTS answer_options (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_id INT,                             
    answer_option VARCHAR(50),                      

    FOREIGN KEY (question_id) REFERENCES question_survey(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_survey (
    user_id INT,
    survey_id INT,
    start_date DATE,
    end_date DATE,
    PRIMARY KEY (user_id, survey_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS user_answer (
    id INT AUTO_INCREMENT PRIMARY KEY,          
    survey_id INT,                              
    answer_option_id INT,                       
    FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE,
    FOREIGN KEY (answer_option_id) REFERENCES answer_options(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS passwords (
    user_id INT PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL,
    last_changed DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
-- משתמשים
-- INSERT  IGNORE INTO   users (name, email, phone, city, login_date) VALUES
-- ('דנה לוי', 'dana.levi@example.com', '050-1234567', 'תל אביב', '2025-06-14'),
-- ('יוסי כהן', 'yossi.cohen@example.com', '052-9876543', 'חיפה', '2025-06-12'),
-- ('שרה פרץ', 'sara.peretz@example.com', '053-5678910', 'ירושלים', '2025-06-10'),
-- ('אבי רוזן', 'avi.rozen@example.com', '054-4567891', 'באר שבע', '2025-06-13');

-- -- סקרים
-- INSERT  IGNORE INTO   survey (manager_id, subject, min_users, start_date, end_date, status) VALUES
-- (1, 'סקר שביעות רצון לקוחות', 10, '2025-06-01', '2025-06-30', 'active'),
-- (2, 'סקר חווית קנייה', 5, '2025-06-05', '2025-06-20', 'active');

-- -- שאלות בסקרים
-- INSERT  IGNORE INTO  question_survey (survey_id, description, required) VALUES
-- (1, 'עד כמה היית מרוצה מהשירות שקיבלת?', TRUE),
-- (1, 'האם תמליץ עלינו לחבריך?', TRUE),
-- (2, 'איך היית מדרג את איכות המוצר?', TRUE),
-- (2, 'האם המחיר הוגן לדעתך?', FALSE);

-- -- אופציות תשובה לשאלות בסקרים
-- -- שימי לב: כאן משתמשים ב-question_id (ולא survey_id)
-- INSERT  IGNORE INTO  answer_options (question_id, answer_option) VALUES
-- (1, 'בחירה מרובה'),
-- (1, '111'),
-- (1, '3 - סביר'),
-- (1, '4 - טוב'),
-- (1, '5 - מצוין'),
-- (2, 'כן'),
-- (2, 'לא'),
-- (2, 'אולי');

-- -- משתמשים משתתפים בסקרים
-- INSERT  IGNORE INTO   user_survey (user_id, survey_id, start_date, end_date) VALUES
-- (3, 1, '2025-06-10', '2025-06-10'),
-- (4, 1, '2025-06-12', '2025-06-12'),
-- (3, 2, '2025-06-11', '2025-06-11');

-- -- תשובות של המשתמשים לאופציות
-- INSERT  IGNORE INTO  user_answer (survey_id, answer_option_id) VALUES
-- (1, 4),
-- (1, 6),
-- (2, 5);

-- -- סיסמאות
-- INSERT  IGNORE INTO   passwords (user_id, password_hash) VALUES
-- (1, 'hashed_password_1'),
-- (2, 'hashed_password_2'),
-- (3, 'hashed_password_3'),
-- (4, 'hashed_password_4');

-- משתמשים
INSERT IGNORE INTO users (name, email, phone, city, login_date) VALUES
('דנה לוי', 'dana.levi@example.com', '050-1234567', 'תל אביב', '2025-06-14'),
('יוסי כהן', 'yossi.cohen@example.com', '052-9876543', 'חיפה', '2025-06-12'),
('שרה פרץ', 'sara.peretz@example.com', '053-5678910', 'ירושלים', '2025-06-10'),
('אבי רוזן', 'avi.rozen@example.com', '054-4567891', 'באר שבע', '2025-06-13');

-- סקרים
INSERT IGNORE INTO survey (manager_id, subject, min_users, start_date, end_date, status) VALUES
(1, 'סקר שביעות רצון לקוחות', 10, '2025-06-01', '2025-06-30', 'active'),
(2, 'סקר חווית קנייה', 5, '2025-06-05', '2025-06-20', 'active');

-- שאלות בסקרים
INSERT IGNORE INTO question_survey (survey_id, description, required) VALUES
(1, 'עד כמה היית מרוצה מהשירות שקיבלת?', TRUE),
(1, 'האם תמליץ עלינו לחבריך?', TRUE),
(2, 'איך היית מדרג את איכות המוצר?', TRUE),
(2, 'האם המחיר הוגן לדעתך?', FALSE);

-- אופציות תשובה לשאלות בסקרים
INSERT IGNORE INTO answer_options (question_id, answer_option) VALUES
(1, '1 - גרוע'),
(1, '2 - לא מספק'),
(1, '3 - סביר'),
(1, '4 - טוב'),
(1, '5 - מצוין'),
(2, 'כן'),
(2, 'לא'),
(2, 'אולי'),
(3, '1 - גרוע'),
(3, '2 - לא מספק'),
(3, '3 - סביר'),
(3, '4 - טוב'),
(3, '5 - מצוין'),
(4, 'כן'),
(4, 'לא');

-- משתמשים משתתפים בסקרים
INSERT IGNORE INTO user_survey (user_id, survey_id, start_date, end_date) VALUES
(3, 1, '2025-06-10', '2025-06-10'),
(4, 1, '2025-06-12', '2025-06-12'),
(3, 2, '2025-06-11', '2025-06-11');

-- תשובות של המשתמשים לאופציות
INSERT IGNORE INTO user_answer (survey_id, answer_option_id) VALUES
(1, 4),
(1, 6),
(2, 5);

-- סיסמאות
INSERT IGNORE INTO passwords (user_id, password_hash) VALUES
(1, 'hashed_password_1'),
(2, 'hashed_password_2'),
(3, 'hashed_password_3'),
(4, 'hashed_password_4');

