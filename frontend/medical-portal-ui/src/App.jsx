import { BrowserRouter, Routes, Route } from "react-router-dom";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import CreatePatient from "./pages/CreatePatient";
import CreateAppointment from "./pages/CreateAppointment";
import Navbar from "./components/Navbar";

function Home() {
  return (
    <div className="app-shell">
      <main className="app-main">
        <section className="card">
          <h1 className="card-title">Medical Portal</h1>
          <p className="card-subtitle">
            Centralized space for patients and doctors to manage appointments
            and share medical information.
          </p>
          <p className="muted-text" style={{ marginTop: "0.75rem" }}>
            Use the navigation bar above to:
          </p>
          <ul className="list" style={{ marginTop: "0.5rem" }}>
            <li className="list-item">
              <div className="list-item-main">
                <span className="list-item-title">Patient Dashboard</span>
                <span className="list-item-subtitle">
                  View a specific patient&apos;s profile and appointments.
                </span>
              </div>
            </li>
            <li className="list-item">
              <div className="list-item-main">
                <span className="list-item-title">Doctor Dashboard</span>
                <span className="list-item-subtitle">
                  View a doctor&apos;s appointments and patient schedule.
                </span>
              </div>
            </li>
            <li className="list-item">
              <div className="list-item-main">
                <span className="list-item-title">Create Patient</span>
                <span className="list-item-subtitle">
                  Register a new patient in the system.
                </span>
              </div>
            </li>
            <li className="list-item">
              <div className="list-item-main">
                <span className="list-item-title">Create Appointment</span>
                <span className="list-item-subtitle">
                  Book an appointment between a patient and a doctor.
                </span>
              </div>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/patient/:id" element={<PatientDashboard />} />
        <Route path="/doctor/:id" element={<DoctorDashboard />} />
        <Route path="/patient/create" element={<CreatePatient />} />
        <Route path="/appointment/create" element={<CreateAppointment />} />
      </Routes>
      <footer className="app-footer">
        <div className="app-footer-inner">
          <span>UMES MedPortal • Demo project</span>
          <span>Built with React, Flask &amp; Supabase</span>
        </div>
      </footer>
    </BrowserRouter>
  );
}
