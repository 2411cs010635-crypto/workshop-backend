import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import WorkshopList from "./pages/WorkshopList";
import StudentList from "./pages/StudentList";
import RegistrationPage from "./pages/RegistrationPage";
import PaymentPage from "./pages/PaymentPage";
import AttendancePage from "./pages/AttendancePage";
import CertificatePage from "./pages/CertificatePage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/workshops" replace />} />
          <Route path="/workshops" element={<WorkshopList />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/registrations" element={<RegistrationPage />} />
          <Route path="/registrations/:registrationId/pay" element={<PaymentPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/certificates" element={<CertificatePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
