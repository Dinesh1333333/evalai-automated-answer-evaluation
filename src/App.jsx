import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';

// Faculty Pages
import FacultyDashboard from './pages/FacultyDashboard';
import CreateEvaluation from './pages/CreateEvaluation';
import UploadPaper from './pages/UploadPaper';
import AnswerKeySelection from './pages/AnswerKeySelection';
import RubricReview from './pages/RubricReview';
import UploadStudentSheets from './pages/UploadStudentSheets';
import EvaluationProcessing from './pages/EvaluationProcessing';
import EvaluationResults from './pages/EvaluationResults';
import MarksMatrix from './pages/MarksMatrix';
import AnalyticsDashboard from './pages/AnalyticsDashboard';
import DownloadCenter from './pages/DownloadCenter';

// Student Pages
import StudentDashboard from './pages/StudentDashboard';
import StudentExamResult from './pages/StudentExamResult';
import StudentQuestionResult from './pages/StudentQuestionResult';
import StudentTranscript from './pages/StudentTranscript';
import StudentDoubtAssistant from './pages/StudentDoubtAssistant';

// layouts
import { FacultyLayout, StudentLayout } from './components/Layouts';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Faculty Private Portal */}
        <Route path="/faculty" element={<FacultyLayout />}>
          <Route index element={<FacultyDashboard />} />
          <Route path="create" element={<CreateEvaluation />} />
          <Route path="upload-paper/:evalId" element={<UploadPaper />} />
          <Route path="answer-key/:evalId" element={<AnswerKeySelection />} />
          <Route path="rubric/:evalId" element={<RubricReview />} />
          <Route path="upload-answers/:evalId" element={<UploadStudentSheets />} />
          <Route path="processing/:evalId" element={<EvaluationProcessing />} />
          <Route path="results/:evalId" element={<EvaluationResults />} />
          <Route path="matrix/:evalId" element={<MarksMatrix />} />
          <Route path="analytics/:evalId" element={<AnalyticsDashboard />} />
          <Route path="downloads" element={<DownloadCenter />} />
        </Route>

        {/* Student Private Portal */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<StudentDashboard />} />
          <Route path="exam/:evalId" element={<StudentExamResult />} />
          <Route path="exam/:evalId/question/:qId" element={<StudentQuestionResult />} />
          <Route path="exam/:evalId/transcript" element={<StudentTranscript />} />
          <Route path="exam/:evalId/doubt" element={<StudentDoubtAssistant />} />
        </Route>

        {/* Fallback Catch-All */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
