import React from 'react';

const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f97316', '#ef4444', '#64748b'];

const questionTypes = {
  multiple_choice: "בחירה מרובה",
  text: "טקסט חופשי",
  rating: "דירוג (1-5)",
  yes_no: "כן/לא"
};

const getChartData = (question, responses) => {
  const questionResponses = responses
    .map(r => r.answers.find(a => a.question_id === question.id)?.answer)
    .filter(Boolean);

  if (questionResponses.length === 0) return [];

  const answerCounts = questionResponses.reduce((acc, answer) => {
    acc[answer] = (acc[answer] || 0) + 1;
    return acc;
  }, {});

  return Object.entries(answerCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export default function QuestionResult({ question, responses, index }) {
  const chartData = getChartData(question, responses);
  const totalQuestionResponses = chartData.reduce((acc, item) => acc + item.value, 0);

  return (
    <div style={{
      borderRadius: '1rem',
      background: 'rgba(255,255,255,0.8)',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      marginBottom: '1.5rem',
      padding: '1rem'
    }}>
      <div style={{ marginBottom: '1rem' }}>
        <p style={{ color: '#7c3aed', fontWeight: 500, fontSize: '0.875rem' }}>שאלה {index + 1}</p>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{question.question}</h2>
        <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>{questionTypes[question.type]}</p>
      </div>
      <div>
        {chartData.map((entry, i) => {
          const percent = totalQuestionResponses > 0 ? (entry.value / totalQuestionResponses) * 100 : 0;
          return (
            <div key={i} style={{ marginBottom: '0.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                <span>{entry.name}</span>
                <span>{entry.value} תגובות ({Math.round(percent)}%)</span>
              </div>
              <div style={{
                height: '10px',
                backgroundColor: '#e5e7eb',
                borderRadius: '999px',
                overflow: 'hidden',
                marginTop: '4px'
              }}>
                <div style={{
                  width: `${percent}%`,
                  backgroundColor: COLORS[i % COLORS.length],
                  height: '100%'
                }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
