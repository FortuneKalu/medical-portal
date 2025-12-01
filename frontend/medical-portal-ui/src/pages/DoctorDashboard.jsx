// src/pages/DoctorDashboard.jsx
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";

/**
 * DoctorDashboard:
 * - Reads doctor ID from the URL: /doctor/:id
 * - Loads doctor profile from /getDoctor?Doctor_ID=...
 * - Loads doctor appointments from /getAppointmentDR?Doctor_ID=...
 * - Uses the global CSS classes defined in index.css (app-shell, card, list, etc.)
 */
export default function DoctorDashboard() {
  // :id must match the route definition in App.jsx (`/doctor/:id`)
  const { id } = useParams();

  // Doctor profile object (from Supabase via Flask)
  const [doctor, setDoctor] = useState(null);

  // List of appointments for this doctor
  const [appointments, setAppointments] = useState([]);

  // Loading + error states for nicer UX
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    console.log("DoctorDashboard useParams id =", id);

    // If there's no ID in the URL, don't even hit the API
    if (!id) {
      setLoading(false);
      setError("No doctor ID in URL. Use /doctor/1, /doctor/2, etc.");
      return;
    }

    async function loadData() {
      try {
        setLoading(true);
        setError("");

        // Fetch doctor profile
        const doctorData = await apiFetch(`/getDoctor?Doctor_ID=${id}`, {
          method: "GET",
        });

        // Fetch appointments for this doctor
        const appointmentData = await apiFetch(
          `/getAppointmentDR?Doctor_ID=${id}`,
          { method: "GET" }
        );

        // Supabase usually returns a list; grab first row if needed
        setDoctor(Array.isArray(doctorData) ? doctorData[0] : doctorData);

        // Ensure we always store an array for rendering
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

  // Early returns for nicer UX
  if (!id) {
    return (
      <div className="app-shell">
        <p className="error-text">
          No doctor ID in URL. Try going to <code>/doctor/1</code>.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="app-shell">
        <main className="app-main">
          <section className="card loading-card">
            <div className="spinner" aria-hidden="true" />
            <p className="muted-text loading-text">Loading Doctor Data...</p>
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

  if (!doctor) {
    return (
      <div className="app-shell">
        <p>No doctor record found.</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Doctor Portal</h1>
      </header>

      <main className="app-main">
        {/* Doctor profile card */}
        <section className="card">
          <h2 className="card-title">
            Dr. {doctor.First_Name} {doctor.Last_Name}
          </h2>
          <p className="card-subtitle">Doctor ID: {doctor.Doctor_ID}</p>
          {doctor.Specialization && (
            <p>Specialization: {doctor.Specialization}</p>
          )}
          {doctor.Email && <p>Email: {doctor.Email}</p>}
          {doctor.Phone && <p>Phone: {doctor.Phone}</p>}
        </section>

        {/* Doctor appointments card */}
        <section className="card">
          <h2 className="card-title">Upcoming Appointments</h2>
          {appointments.length === 0 ? (
            <p className="muted-text">No appointments scheduled.</p>
          ) : (
            <ul className="list">
              {appointments.map((appt) => (
                <li className="list-item" key={appt.Appointment_ID}>
                  <div className="list-item-main">
                    <span className="list-item-title">
                      {appt.Date} — {appt.Location}
                    </span>
                    <span className="list-item-subtitle">
                      Patient ID: {appt.Patient_ID}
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
