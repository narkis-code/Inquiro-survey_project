import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardPage from './Pages/DashboardPage';
import Login from './Pages/Login.jsx';
import Register from './Pages/Register.jsx';
import TakeSurvey from './Pages/TakeSurvey.jsx';
import NotFound from './Pages/NotFound.jsx';
import SurveyResults from './Pages/SurveyResults.jsx';
import MySurveys from './Pages/MySurveys.jsx';
import CreateSurvey from './Pages/CreateSurvey.jsx';
import AppLayout from "./Componnents/AppLayout";
// import CreateSurvey from './Pages/CreateSurvey.jsx';

function App() {
  return (

    <BrowserRouter>
      <Routes>
        <Route index element={<Login />} />
        <Route path='login' element={<Login />} />
        <Route path='register' element={<Register />} />
        <Route path='takeSurvey/:id' element={<TakeSurvey />} />
        <Route element={<AppLayout />}>
          <Route path='/home' element={<DashboardPage />} />
          <Route path='/surveyresults/:id' element={<SurveyResults />} />
          <Route path='/mysurveys' element={<MySurveys />} />
          <Route path='/createsurvey' element={<CreateSurvey />} />
        </Route>
        <Route path='*' element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
