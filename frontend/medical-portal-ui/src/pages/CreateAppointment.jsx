import { useState } from "react";
import { apiFetch } from "../api/client";

/**
 * CreateAppointment:
 * - Form to create an appointment via POST /createAppointment
 * - Sends Patient_ID, Doctor_ID, Date, Location
 */
export default function CreateAppointment() {
  const [form, setForm] = useState({
    patientId: "",
    doctorId: "",
    date: "",
    location: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [resultMessage, setResultMessage] = useState("");
  const [error, setError] = useState("");

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setResultMessage("");
    setError("");

    try {
      // Basic numeric validation
      const patientIdNum = parseInt(form.patientId, 10);
      const doctorIdNum = parseInt(form.doctorId, 10);

      if (!patientIdNum || patientIdNum <= 0) {
        throw new Error("Patient ID must be a positive number.");
      }
      if (!doctorIdNum || doctorIdNum <= 0) {
        throw new Error("Doctor ID must be a positive number.");
      }

      if (!form.date) {
        throw new Error("Date & time are required.");
      }
      if (!form.location.trim()) {
        throw new Error("Location is required.");
      }

      const payload = {
        Patient_ID: patientIdNum,
        Doctor_ID: doctorIdNum,
        // "datetime-local" returns 'YYYY-MM-DDTHH:MM' which Postgres
        // accepts for a TIMESTAMP WITHOUT TIME ZONE
        Date: form.date,
        Location: form.location.trim(),
      };

      const resp = await apiFetch("/createAppointment", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      console.log("CreateAppointment response:", resp);
      setResultMessage("Appointment created successfully.");
      setForm({
        patientId: "",
        doctorId: "",
        date: "",
        location: "",
      });
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong creating the appointment.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-shell">
      <main className="app-main">
        <section className="card">
          <h2 className="card-title">Create Appointment</h2>
          <p className="card-subtitle">
            Schedule a new appointment by linking a patient and a doctor to a
            specific date, time, and location.
          </p>

          <form className="form" onSubmit={onSubmit}>
            {/* Patient ID */}
            <div className="form-group">
              <label className="form-label">
                Patient ID <span className="required">*</span>
              </label>
              <input
                className="input"
                value={form.patientId}
                onChange={updateField("patientId")}
                placeholder="e.g. 1"
                required
              />
            </div>

            {/* Doctor ID */}
            <div className="form-group">
              <label className="form-label">
                Doctor ID <span className="required">*</span>
              </label>
              <input
                className="input"
                value={form.doctorId}
                onChange={updateField("doctorId")}
                placeholder="e.g. 2"
                required
              />
            </div>

            {/* Date & Time */}
            <div className="form-group">
              <label className="form-label">
                Date &amp; Time <span className="required">*</span>
              </label>
              <input
                type="datetime-local"
                className="input"
                value={form.date}
                onChange={updateField("date")}
                required
              />
            </div>

            {/* Location */}
            <div className="form-group">
              <label className="form-label">
                Location <span className="required">*</span>
              </label>
              <input
                className="input"
                value={form.location}
                onChange={updateField("location")}
                placeholder="e.g. UMES Health Center, Room 204"
                required
              />
            </div>

            {/* Submit */}
            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? "Creating..." : "Create Appointment"}
            </button>

            {/* Messages */}
            {resultMessage && <p className="muted-text">{resultMessage}</p>}
            {error && <p className="error-text">{error}</p>}
          </form>
        </section>
      </main>
    </div>
  );
}
