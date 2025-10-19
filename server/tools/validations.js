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

  // נושא הסקר
  if (!survey.subject || typeof survey.subject !== 'string' || survey.subject.trim() === '') {
    errors.push("יש להזין נושא לסקר");
  }

  // מספר משתמשים מינימלי
  if (!Number.isInteger(survey.min_users) || survey.min_users < 1) {
    errors.push("מספר משתמשים מינימלי חייב להיות מספר חיובי");
  }

  // תאריך התחלה
  if (!survey.start_date || isNaN(Date.parse(survey.start_date))) {
    errors.push("תאריך התחלה אינו תקין");
  }

  // תאריך סיום
  if (!survey.end_date || isNaN(Date.parse(survey.end_date))) {
    errors.push("תאריך סיום אינו תקין");
  }

  // בדיקת טווח בין תאריכים
  if (
    survey.start_date &&
    survey.end_date &&
    Date.parse(survey.start_date) > Date.parse(survey.end_date)
  ) {
    errors.push("תאריך הסיום חייב להיות אחרי או שווה לתאריך ההתחלה");
  }

  // סטטוס
  const validStatuses = ['draft', 'active', 'closed'];
  if (!validStatuses.includes(survey.status)) {
    errors.push("סטטוס לא תקין. ערכים מותרים: draft, active, closed");
  }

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
export  function validateQuestion(question) {
  const errors = [];

  if (!question || typeof question !== 'object') {
    errors.push("אובייקט שאלה לא תקין");
    return errors;
  }

  const { survey_id, description, required } = question;

  if (!Number.isInteger(survey_id) || survey_id <= 0) {
    errors.push("survey_id חייב להיות מספר שלם חיובי");
  }

  if (!description || typeof description !== "string" || description.trim() === "") {
    errors.push("description נדרש ולא יכול להיות ריק");
  }

  if (typeof required !== "boolean") {
    errors.push("required חייב להיות true או false");
  }

  return errors;
}
export function validateAnswerOptions(answerOptions) {
  const errors = [];

  if (!Array.isArray(answerOptions)) {
    errors.push("התשובות צריכות להיות במערך.");
    return errors;
  }

  answerOptions.forEach((opt, index) => {
    if (!opt.question_id || typeof opt.question_id !== "number") {
      errors.push(`תשובה ${index + 1}: question_id חסר או לא מספר.`);
    }

    if (
      !opt.answer_option ||
      typeof opt.answer_option !== "string" ||
      opt.answer_option.trim() === ""
    ) {
      errors.push(`תשובה ${index + 1}: הטקסט של האפשרות לא תקין.`);
    }

    if (opt.answer_option.length > 50) {
      errors.push(`תשובה ${index + 1}: האפשרות חורגת מ-50 תווים.`);
    }
  });

  return errors;
}

