// בדיקת תקינות ל-user
export function validateUser(user) {
  const errors = [];

  // בדיקת שם: קיים, מחרוזת, לא ריק
  if (!('name' in user) || typeof user.name !== 'string' || user.name.trim() === '') {
    errors.push('name חייב להיות מחרוזת לא ריקה.');
  }

  // בדיקת אימייל: קיים, מחרוזת, תואם לפורמט אימייל תקין
  if (!('email' in user) || typeof user.email !== 'string' || user.email.trim() === '') {
    errors.push('email חייב להיות מחרוזת לא ריקה.');
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(user.email)) {
      errors.push('email אינו תקין.');
    }
  }

  // בדיקת טלפון: קיים, מחרוזת, מכיל רק ספרות ותווים חוקיים (למשל + -)
  if (!('phone' in user) || typeof user.phone !== 'string' || user.phone.trim() === '') {
    errors.push('phone חייב להיות מחרוזת לא ריקה.');
  } else {
    const phoneRegex = /^[\d+\-()\s]{7,20}$/;
    if (!phoneRegex.test(user.phone)) {
      errors.push('phone חייב להכיל רק ספרות ותווים חוקיים (+ - () ).');
    }
  }

  // בדיקת עיר: קיים, מחרוזת, לא ריקה
  if (!('city' in user) || typeof user.city !== 'string' || user.city.trim() === '') {
    errors.push('city חייב להיות מחרוזת לא ריקה.');
  }

  return errors;
}
export function validateSurvey(survey) {
  const errors = [];
  //ללעשות ולידציה
  return errors;

}

export function validateUserInSurvey(userSurvey) {
  const errors = [];

  // בדיקה טכנית של שדות מזהים
  if (!userSurvey.user_id) errors.push('user_id חובה.');
  if (!userSurvey.survey_id) errors.push('survey_id חובה.');

  // בדיקת תאריכים
  const now = new Date();
  if (userSurvey.start_date && new Date(userSurvey.start_date) > now) {
      errors.push('תאריך התחלה לא יכול להיות בעתיד.');
  }

  return errors;
}


