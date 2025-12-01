import { useState } from "react";
import { apiFetch } from "../api/client";

export default function CreatePatient() {
  const [form, setForm] = useState({
    username: "",
    firstName: "",
    lastName: "",
    age: "",
    dateOfBirth: "",
    gender: "",
    race: "",
    email: "",
    pharmacy: "",
    address: "",
    primaryDoctorId: "",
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
      const ageNum = parseInt(form.age, 10);
      if (!ageNum || ageNum <= 0 || ageNum > 130) {
        throw new Error("Age must be a positive number (1–130).");
      }

      if (!form.dateOfBirth) {
        throw new Error("Date of Birth is required.");
      }

      if (!form.username.trim()) {
        throw new Error("Username is required.");
      }
      if (!form.firstName.trim() || !form.lastName.trim()) {
        throw new Error("First Name and Last Name are required.");
      }

      const payload = {
        UserName: form.username.trim(),
        First_Name: form.firstName.trim(),
        Last_Name: form.lastName.trim(),
        Age: ageNum,
        Date_of_Birth: form.dateOfBirth, // YYYY-MM-DD from <input type="date" />
      };

      // Optional fields
      if (form.gender) payload.Gender = form.gender;
      if (form.race) payload.Race = form.race;
      if (form.email.trim()) payload.Email = form.email.trim();
      if (form.pharmacy.trim()) payload.Pharmacy = form.pharmacy.trim();
      if (form.address.trim()) payload.Address = form.address.trim();

      if (form.primaryDoctorId) {
        const docId = parseInt(form.primaryDoctorId, 10);
        if (!docId || docId <= 0) {
          throw new Error("Primary Doctor ID must be a positive number.");
        }
        payload.Primary_Doctor_ID = docId;
      }
//Magic Happens Here
      const resp = await apiFetch("/createPatient", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      console.log("CreatePatient response:", resp);
      setResultMessage("Patient created successfully.");
      setForm({
        username: "",
        firstName: "",
        lastName: "",
        age: "",
        dateOfBirth: "",
        gender: "",
        race: "",
        email: "",
        pharmacy: "",
        address: "",
        primaryDoctorId: "",
      });
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong creating the patient.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-shell">
      <main className="app-main">
        <section className="card">
          <h2 className="card-title">Create Patient</h2>
          <p className="card-subtitle">
            Register a new patient in the system. Fields marked * are required.
          </p>

          <form className="form" onSubmit={onSubmit}>
            {/* Username */}
            <div className="form-group">
              <label className="form-label">
                Username <span className="required">*</span>
              </label>
              <input
                className="input"
                value={form.username}
                onChange={updateField("username")}
                placeholder="e.g. fortune.kalu"
                required
              />
            </div>

            {/* First Name */}
            <div className="form-group">
              <label className="form-label">
                First Name <span className="required">*</span>
              </label>
              <input
                className="input"
                value={form.firstName}
                onChange={updateField("firstName")}
                required
              />
            </div>

            {/* Last Name */}
            <div className="form-group">
              <label className="form-label">
                Last Name <span className="required">*</span>
              </label>
              <input
                className="input"
                value={form.lastName}
                onChange={updateField("lastName")}
                required
              />
            </div>

            {/* Age */}
            <div className="form-group">
              <label className="form-label">
                Age <span className="required">*</span>
              </label>
              <input
                type="number"
                className="input"
                value={form.age}
                onChange={updateField("age")}
                min="1"
                max="130"
                required
              />
            </div>

            {/* Date of Birth */}
            <div className="form-group">
              <label className="form-label">
                Date of Birth <span className="required">*</span>
              </label>
              <input
                type="date"
                className="input"
                value={form.dateOfBirth}
                onChange={updateField("dateOfBirth")}
                required
              />
            </div>

            {/* Gender (dropdown) */}
            <div className="form-group">
              <label className="form-label">Gender</label>
              <select
                className="input"
                value={form.gender}
                onChange={updateField("gender")}
              >
                <option value="">Select gender...</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            {/* Race (dropdown) */}
            <div className="form-group">
              <label className="form-label">Race</label>
              <select
                className="input"
                value={form.race}
                onChange={updateField("race")}
              >
                <option value="">Select race...</option>
                <option value="Black or African American">
                  Black or African American
                </option>
                <option value="White">White</option>
                <option value="Asian">Asian</option>
                <option value="Hispanic or Latino">Hispanic or Latino</option>
                <option value="Native American or Alaska Native">
                  Native American or Alaska Native
                </option>
                <option value="Native Hawaiian or Other Pacific Islander">
                  Native Hawaiian or Other Pacific Islander
                </option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="input"
                value={form.email}
                onChange={updateField("email")}
                placeholder="e.g. patient@umes.edu"
              />
            </div>

            {/* Pharmacy */}
            <div className="form-group">
              <label className="form-label">Preferred Pharmacy</label>
              <input
                className="input"
                value={form.pharmacy}
                onChange={updateField("pharmacy")}
                placeholder="e.g. Walmart Pharmacy, Princess Anne"
              />
            </div>

            {/* Address */}
            <div className="form-group">
              <label className="form-label">Address</label>
              <input
                className="input"
                value={form.address}
                onChange={updateField("address")}
                placeholder="e.g. 1234 Residence Apt Rd, Princess Anne"
              />
            </div>

            {/* Primary Doctor ID */}
            <div className="form-group">
              <label className="form-label">Primary Doctor ID (optional)</label>
              <input
                className="input"
                value={form.primaryDoctorId}
                onChange={updateField("primaryDoctorId")}
                placeholder="e.g. 1"
              />
            </div>

            {/* Submit */}
            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? "Creating..." : "Create Patient"}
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
