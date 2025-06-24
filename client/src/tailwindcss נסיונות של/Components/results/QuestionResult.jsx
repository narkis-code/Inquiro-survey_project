
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { motion } from "framer-motion";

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

  if (question.type === "rating") {
    return [1, 2, 3, 4, 5].map(star => ({
      name: `${star} כוכבים`,
      value: answerCounts[star] || 0,
    }));
  }

  if (question.type === "yes_no") {
    return [
      { name: "כן", value: answerCounts["yes"] || 0 },
      { name: "לא", value: answerCounts["no"] || 0 },
    ];
  }

  return Object.entries(answerCounts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export default function QuestionResult({ question, responses, index }) {
  const chartData = getChartData(question, responses);
  const totalQuestionResponses = chartData.reduce((acc, item) => acc + item.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div className="text-right">
              <p className="text-sm font-medium text-purple-700">שאלה {index + 1}</p>
              <CardTitle>{question.question}</CardTitle>
              <p className="text-sm text-gray-500">{questionTypes[question.type]}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {question.type === 'text' ? (
            <div className="max-h-64 overflow-y-auto space-y-2 pr-4">
              {responses.map(r => r.answers.find(a => a.question_id === question.id)?.answer)
                .filter(Boolean)
                .map((answer, i) => (
                  <div key={i} className="p-2 border-r-2 border-purple-200 bg-gray-50 rounded-md text-sm">
                    {answer}
                  </div>
              ))}
            </div>
          ) : (
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 50, left: 20, bottom: 5 }}>
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 12, fill: '#334155' }} stroke="#e2e8f0" />
                  <Tooltip
                    cursor={{ fill: 'rgba(238, 242, 255, 0.5)' }}
                    contentStyle={{ borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}
                    labelStyle={{ fontWeight: 'bold' }}
                    formatter={(value) => [`${value} תגובות`, 'סה"כ']}
                  />
                  <Bar dataKey="value" barSize={30}>
                    <LabelList 
                      dataKey="value" 
                      position="right" 
                      formatter={(value) => `${Math.round((value / totalQuestionResponses) * 100)}%`}
                      style={{ fill: '#475569', fontSize: '12px' }}
                    />
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
