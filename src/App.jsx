import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import HomePage from './pages/HomePage.jsx'
import PatientEditPage from './pages/PatientEditPage.jsx'
import PatientDetailPage from './pages/PatientDetailPage.jsx'
import SessionSetupPage from './pages/SessionSetupPage.jsx'
import SessionPlayPage from './pages/SessionPlayPage.jsx'
import SessionResultPage from './pages/SessionResultPage.jsx'
import PracticePage from './pages/PracticePage.jsx'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/patients/new" element={<PatientEditPage />} />
        <Route path="/patients/:id/edit" element={<PatientEditPage />} />
        <Route path="/patients/:id" element={<PatientDetailPage />} />
        <Route path="/session/setup/:patientId" element={<SessionSetupPage />} />
        <Route path="/session/play/:sessionId" element={<SessionPlayPage />} />
        <Route path="/session/result/:sessionId" element={<SessionResultPage />} />
        <Route path="/practice" element={<PracticePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
