import { Navigate, Route, Routes } from 'react-router-dom';
import InteractiveBg from './components/InteractiveBg';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CaseStudySkeleton from './pages/CaseStudySkeleton';

export default function App() {
  return (
    <>
      <InteractiveBg />
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomePage />} />
        <Route
          path="/lims"
          element={
            <CaseStudySkeleton
              route="/lims"
              title="Food Testing Lab LIMS"
              subtitle="ISO/IEC 17025-aligned Laboratory Information Management System"
            />
          }
        />
        <Route
          path="/ramsita"
          element={
            <CaseStudySkeleton
              route="/ramsita"
              title="RAMSITA 2026 Conference Platform"
              subtitle="Multi-track Academic Conference Assessment & Management System"
            />
          }
        />
        <Route
          path="/ikigai"
          element={
            <CaseStudySkeleton
              route="/ikigai"
              title="IKIGAI 2026 Hackathon Platform"
              subtitle="36-hour Hackathon Operations & Real-time Judging Platform"
            />
          }
        />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </>
  );
}
