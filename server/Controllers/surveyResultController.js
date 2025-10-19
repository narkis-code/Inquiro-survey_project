import * as surveyResultsModel from '../Models/surveyResultsModel.js';

export async function getSurveyResults(req, res) {
  try {
    const surveyId = req.params.survey_id;
    const results = await surveyResultsModel.getSurveyResults(surveyId);
    if (!results || results.length === 0) {
      return res.status(404).json({ error: "No results found for this survey" });
    }
    return res.status(200).json(results);
  } catch (error) {
    console.error("Survey results error:", error.message);
    return res.status(500).json({ error: `Failed to fetch survey results: ${error.message}` });
  }
}