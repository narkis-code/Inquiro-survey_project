import pool from '../db.js';

export async function getSurveyResults(surveyId) {
  try {
const [rows] = await pool.query(`
  SELECT 
    q.id AS question_id,
    q.description AS question,
    ao.id AS option_id,
    ao.answer_option AS option_text,
    COUNT(ua.id) AS vote_count
  FROM question_survey q
  JOIN answer_options ao ON ao.question_id = q.id
  LEFT JOIN user_answer ua ON ua.answer_option_id = ao.id
  WHERE q.survey_id = ?
  GROUP BY q.id, ao.id
  ORDER BY q.id, ao.id
`, [surveyId]);



const grouped = {};
for (const row of rows) {
  if (!grouped[row.question_id]) {
    grouped[row.question_id] = {
      question_id: row.question_id,
      question: row.question,
      options: [],
      total_votes: 0
    };
  }
  grouped[row.question_id].options.push({
    id: row.option_id,
    text: row.option_text,
    count: row.vote_count
  });
  grouped[row.question_id].total_votes += row.vote_count;
}

return Object.values(grouped);



  } catch (err) {
    console.error("DB Error:", err.sqlMessage || err.message);
    throw err;
  }
}
