// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

/**
 * Global navbar using only global CSS classes from index.css.
 */
export default function Navbar() {
  const [patientId, setPatientId] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const navigate = useNavigate();

  const goToPatient = (e) => {
    e.preventDefault();
    if (!patientId) return;
    setDoctorId("");
    navigate(`/patient/${patientId}`);
  };

  const goToDoctor = (e) => {
    e.preventDefault();
    if (!doctorId) return;
    setPatientId("");
    navigate(`/doctor/${doctorId}`);
  };

  return (
    <header className="navbar">
      <nav className="navbar-inner">
        <div className="navbar-left">
          <Link to="/" className="navbar-brand">
            <span className="app-title">MedPortal</span>
          </Link>

          <div className="navbar-links">
            <Link className="navbar-link" to="/patient/create">
              Create Patient
            </Link>
            <Link className="navbar-link" to="/appointment/create">
              Create Appointment
            </Link>
          </div>
        </div>

        <div className="navbar-right">
          <form className="navbar-form" onSubmit={goToPatient}>
            <input
              className="input navbar-input"
              placeholder="Patient ID"
              value={patientId}
              onChange={(e) => setPatientId(e.target.value)}
            />
            <button className="btn" type="submit">
              Go
            </button>
          </form>

          <form className="navbar-form" onSubmit={goToDoctor}>
            <input
              className="input navbar-input"
              placeholder="Doctor ID"
              value={doctorId}
              onChange={(e) => setDoctorId(e.target.value)}
            />
            <button className="btn" type="submit">
              Go
            </button>
          </form>
        </div>
      </nav>
    </header>
  );
}
