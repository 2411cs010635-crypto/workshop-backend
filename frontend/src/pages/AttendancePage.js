import React, { useEffect, useState } from "react";
import {
  getWorkshops,
  getRegistrationsByWorkshop,
  getAttendanceByWorkshop,
  markAttendance,
} from "../api/api";

export default function AttendancePage() {
  const [workshops, setWorkshops] = useState([]);
  const [workshopId, setWorkshopId] = useState("");
  const [registrations, setRegistrations] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getWorkshops().then((res) => setWorkshops(res.data));
  }, []);

  const loadWorkshopData = (id) => {
    if (!id) {
      setRegistrations([]);
      setAttendanceMap({});
      return;
    }
    getRegistrationsByWorkshop(id).then((res) =>
      setRegistrations(res.data.filter((r) => r.status === "CONFIRMED"))
    );
    getAttendanceByWorkshop(id).then((res) => {
      const map = {};
      res.data.forEach((a) => {
        map[a.registration.id] = a.present;
      });
      setAttendanceMap(map);
    });
  };

  const handleWorkshopChange = (e) => {
    const id = e.target.value;
    setWorkshopId(id);
    loadWorkshopData(id);
  };

  const handleMark = (registrationId, present) => {
    setError("");
    setSuccess("");
    markAttendance(registrationId, present)
      .then(() => {
        setSuccess("Attendance updated");
        loadWorkshopData(workshopId);
      })
      .catch((err) => setError(err.response?.data?.message || "Failed to mark attendance"));
  };

  return (
    <div>
      <div className="card">
        <h2>Mark Attendance</h2>
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}
        <div className="field" style={{ maxWidth: 400 }}>
          <label>Select Workshop</label>
          <select value={workshopId} onChange={handleWorkshopChange}>
            <option value="">-- Select Workshop --</option>
            {workshops.map((w) => (
              <option key={w.id} value={w.id}>{w.title}</option>
            ))}
          </select>
        </div>
      </div>

      {workshopId && (
        <div className="card">
          <h2>Confirmed Registrations</h2>
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Email</th>
                <th>Current Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((r) => {
                const status = attendanceMap[r.id];
                return (
                  <tr key={r.id}>
                    <td>{r.student?.name}</td>
                    <td>{r.student?.email}</td>
                    <td>
                      {status === undefined ? (
                        <span className="badge PENDING_PAYMENT">NOT MARKED</span>
                      ) : status ? (
                        <span className="badge CONFIRMED">PRESENT</span>
                      ) : (
                        <span className="badge CANCELLED">ABSENT</span>
                      )}
                    </td>
                    <td>
                      <button className="btn small success" onClick={() => handleMark(r.id, true)}>Present</button>
                      <button className="btn small danger" onClick={() => handleMark(r.id, false)}>Absent</button>
                    </td>
                  </tr>
                );
              })}
              {registrations.length === 0 && (
                <tr><td colSpan="4">No confirmed registrations for this workshop yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
