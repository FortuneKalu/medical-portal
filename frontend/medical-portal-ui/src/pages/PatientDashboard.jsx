// src/pages/PatientDashboard.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";

export default function PatientDashboard() {
  // This must match ":id" in App.jsx
  const { id } = useParams();

  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Log to verify what React thinks the id is
    console.log("PatientDashboard useParams id =", id);

    // If there is no id in the URL, don't hit the API
    if (!id) {
      setLoading(false);
      setError("No patient ID in URL. Use /patient/2, /patient/3, etc.");
      return;
    }

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        // ✅ id will now be something like "2"
        const patientData = await apiFetch(`/getPatient?Patient_ID=${id}`, {
          method: "GET",
        });

        const appointmentData = await apiFetch(
          `/getAppointmentPatient?Patient_ID=${id}`,
          {
            method: "GET",
          }
        );

        setPatient(Array.isArray(patientData) ? patientData[0] : patientData);
        setAppointments(Array.isArray(appointmentData) ? appointmentData : []);
      } catch (err) {
        console.error(err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [id]);

  if (!id) {
    return (
      <div className="app-shell">
        <p className="error-text">
          No patient ID in URL. Try going to <code>/patient/2</code>.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="app-shell">
        <main className="app-main">
          <section className="card loading-card">
            <div className="spinner" aria-hidden="true"></div>
            <p className="muted-text loading-text">Loading Patient Data...</p>
          </section>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-shell">
        <p className="error-text">Error: {error}</p>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="app-shell">
        <p>No patient found.</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <main className="app-main">
        <section className="card">
          <h2 className="card-title">
            {patient.First_Name} {patient.Last_Name}
          </h2>
          <p className="card-subtitle">Patient ID: {patient.Patient_ID}</p>
          <p>Email: {patient.Email}</p>
          <p>Primary Doctor ID: {patient.Primary_Doctor_ID}</p>
        </section>

        <section className="card">
          <h2 className="card-title">Appointments</h2>
          {appointments.length === 0 ? (
            <p className="muted-text">No appointments found.</p>
          ) : (
            <ul className="list">
              {appointments.map((appt) => (
                <li className="list-item" key={appt.Appointment_ID}>
                  <div className="list-item-main">
                    <span className="list-item-title">
                      {appt.Date} at {appt.Location}
                    </span>
                    <span className="list-item-subtitle">
                      Doctor ID: {appt.Doctor_ID}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
