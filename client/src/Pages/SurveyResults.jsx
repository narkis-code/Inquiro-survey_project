import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchFromServer } from "../hooks/useFetch";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  Cell,
} from "recharts";
import "../CSS/SurveyResult.css";

const COLORS = [
  "#6C5B7B",
  "#355C7D",
  "#F67280",
  "#C06C84",
  "#F8B195",
  "#355C7D",
  "#99B898",
];

export default function SurveyResults() {
  const { id: surveyId } = useParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await fetchFromServer(`surveyResult/${surveyId}`, "GET");
        setResults(res);
      } catch (err) {
        setError("שגיאה בטעינת תוצאות הסקר");
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [surveyId]);

  if (loading) return <div style={{textAlign:"center", fontSize:"1.2rem"}}>📊 טוען תוצאות...</div>;
  if (error) return <div style={{color:"red", textAlign:"center"}}>{error}</div>;
  if (results.length === 0) return <div style={{textAlign:"center"}}>אין תוצאות להצגה.</div>;

  return (
    <div className="survey-results" dir="rtl" style={{ maxWidth: 900, margin: "auto", padding: 20, fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: 30, fontSize: "2rem", fontWeight: "bold" }}>
        📊 תוצאות הסקר
      </h2>

      {results.map((question, qIndex) => {
        const totalVotes = question.total_votes || 1; // למנוע חילוק ב-0
        const data = question.options.map((option) => ({
          name: option.text || "(ללא טקסט)",
          votes: option.count || 0,
          percent: ((option.count / totalVotes) * 100).toFixed(1),
        }));

        return (
          <div
            key={question.question_id}
            style={{
              backgroundColor: "#fff",
              borderRadius: 12,
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              padding: 25,
              marginBottom: 35,
              transition: "transform 0.3s ease",
            }}
            className="question-card"
          >
            <h3 style={{ marginBottom: 15, fontSize: "1.4rem", color: "#333" }}>
              🎯 {question.description || question.question || "שאלה ללא כותרת"}
            </h3>

            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 10, right: 40, left: 80, bottom: 10 }}
                barCategoryGap="25%"
              >
                <XAxis
                  type="number"
                  domain={[0, "dataMax"]}
                  tickCount={6}
                  allowDecimals={false}
                  axisLine={{ stroke: "#ccc" }}
                  tickLine={false}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  width={140}
                  axisLine={false}
                  tickLine={false}
                  style={{ fontSize: 14, fill: "#555" }}
                />
                <Tooltip
                  cursor={{ fill: "rgba(200, 200, 200, 0.2)" }}
                  formatter={(value) => [`${value} הצבעות`, "סה״כ"]}
                  itemStyle={{ fontSize: 14 }}
                />
                <Bar
                  dataKey="votes"
                  isAnimationActive
                  radius={[6, 6, 6, 6]}
                  barSize={28}
                >
                  {data.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                      cursor="pointer"
                      style={{ filter: "drop-shadow(0 0 2px rgba(0,0,0,0.15))" }}
                    />
                  ))}
                  <LabelList
                    dataKey="percent"
                    position="right"
                    formatter={(v) => `${v}%`}
                    style={{ fill: "#333", fontWeight: "bold", fontSize: 14 }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        );
      })}
    </div>
  );
}
