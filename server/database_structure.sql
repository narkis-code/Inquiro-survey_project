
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
-- הכנסת נתוני דוגמה
INSERT IGNORE INTO users (id, name, email, phone, city, login_date) VALUES
(1, 'דנה לוי', 'dana.levi@example.com', '050-1234567', 'תל אביב', '2025-06-14'),
(2, 'יוסי כהן', 'yossi.cohen@example.com', '052-9876543', 'חיפה', '2025-06-12'),
(3, 'שרה פרץ', 'sara.peretz@example.com', '053-5678910', 'ירושלים', '2025-06-10'),
(4, 'אבי רוזן', 'avi.rozen@example.com', '054-4567891', 'באר שבע', '2025-06-13');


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
INSERT IGNORE INTO survey (id, manager_id, subject, min_users, start_date, end_date, status) VALUES
(1, 1, 'סקר שביעות רצון לקוחות', 10, '2025-06-01', '2025-06-30', 'active'),
(2, 2, 'סקר חווית קנייה', 5, '2025-06-05', '2025-06-20', 'active');

-- שאלה בסקר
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
(4, 2, 'האם המחיר הוגן לדעתך?', FALSE);

-- אופציה לשאלה בסקר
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
(15, 4, 'לא');

CREATE TABLE IF NOT EXISTS user_survey (
    user_id INT,
    survey_id INT,
    start_date DATETIME NOT NULL,
    end_date DATETIME NULL,
    PRIMARY KEY (user_id, survey_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE
);

INSERT IGNORE INTO user_survey (user_id, survey_id, start_date, end_date) VALUES
(3, 1, '2025-06-10 10:00:00', '2025-06-10 10:30:00'),
(4, 1, '2025-06-12 09:15:00', '2025-06-12 09:45:00'),
(3, 2, '2025-06-11 14:00:00', '2025-06-11 14:30:00');

CREATE TABLE IF NOT EXISTS user_answer (
    id INT AUTO_INCREMENT PRIMARY KEY,          
    survey_id INT,                              
    answer_option_id INT,                       
    FOREIGN KEY (survey_id) REFERENCES survey(id) ON DELETE CASCADE,
    FOREIGN KEY (answer_option_id) REFERENCES answer_options(id) ON DELETE CASCADE
);

INSERT IGNORE INTO user_answer (survey_id, answer_option_id) VALUES
(1, 4),
(1, 6),
(2, 5);

CREATE TABLE IF NOT EXISTS passwords (
    user_id INT PRIMARY KEY,
    password_hash VARCHAR(255) NOT NULL,
    last_changed DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

INSERT IGNORE INTO passwords (user_id, password_hash) VALUES
(1, 'hashed_password_1'),
(2, 'hashed_password_2'),
(3, 'hashed_password_3'),
(4, 'hashed_password_4');



