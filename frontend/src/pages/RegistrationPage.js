import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getStudents,
  getWorkshops,
  getRegistrations,
  registerForWorkshop,
  cancelRegistration,
} from "../api/api";

export default function RegistrationPage() {
  const [students, setStudents] = useState([]);
  const [workshops, setWorkshops] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [studentId, setStudentId] = useState("");
  const [workshopId, setWorkshopId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = () => {
    getStudents().then((res) => setStudents(res.data));
    getWorkshops().then((res) => setWorkshops(res.data));
    getRegistrations().then((res) => setRegistrations(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleRegister = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (!studentId || !workshopId) {
      setError("Please select both a student and a workshop");
      return;
    }
    registerForWorkshop(studentId, workshopId)
      .then(() => {
        setSuccess("Registration created — proceed to payment to confirm the seat.");
        setStudentId("");
        setWorkshopId("");
        load();
      })
      .catch((err) => setError(err.response?.data?.message || "Registration failed"));
  };

  const handleCancel = (id) => {
    if (!window.confirm("Cancel this registration?")) return;
    cancelRegistration(id)
      .then(() => load())
      .catch((err) => setError(err.response?.data?.message || "Cancel failed"));
  };

  return (
    <div>
      <div className="card">
        <h2>Register Student for Workshop</h2>
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}
        <form onSubmit={handleRegister}>
          <div className="grid-2">
            <div className="field">
              <label>Student</label>
              <select value={studentId} onChange={(e) => setStudentId(e.target.value)}>
                <option value="">-- Select Student --</option>
                {students.map((s) => (
                  <option key={s.id} value={s.id}>{s.name} ({s.email})</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label>Workshop</label>
              <select value={workshopId} onChange={(e) => setWorkshopId(e.target.value)}>
                <option value="">-- Select Workshop --</option>
                {workshops.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.title} — ₹{w.fee} ({w.seatsFilled}/{w.capacity ?? "∞"})
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button className="btn" type="submit">Register</button>
        </form>
      </div>

      <div className="card">
        <h2>All Registrations</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Student</th>
              <th>Workshop</th>
              <th>Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.student?.name}</td>
                <td>{r.workshop?.title}</td>
                <td>{r.registrationDate ? new Date(r.registrationDate).toLocaleString() : ""}</td>
                <td><span className={`badge ${r.status}`}>{r.status}</span></td>
                <td>
                  {r.status === "PENDING_PAYMENT" && (
                    <Link className="btn small success" to={`/registrations/${r.id}/pay`}>Pay</Link>
                  )}
                  {r.status !== "CANCELLED" && (
                    <button className="btn small danger" onClick={() => handleCancel(r.id)}>Cancel</button>
                  )}
                </td>
              </tr>
            ))}
            {registrations.length === 0 && <tr><td colSpan="6">No registrations yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
