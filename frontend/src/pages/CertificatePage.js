import React, { useEffect, useState } from "react";
import {
  getWorkshops,
  getRegistrationsByWorkshop,
  getAttendanceByWorkshop,
  generateCertificate,
  downloadCertificateUrl,
} from "../api/api";

export default function CertificatePage() {
  const [workshops, setWorkshops] = useState([]);
  const [workshopId, setWorkshopId] = useState("");
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getWorkshops().then((res) => setWorkshops(res.data));
  }, []);

  const loadData = (id) => {
    if (!id) {
      setRows([]);
      return;
    }
    Promise.all([getRegistrationsByWorkshop(id), getAttendanceByWorkshop(id)]).then(
      ([regRes, attRes]) => {
        const confirmed = regRes.data.filter((r) => r.status === "CONFIRMED");
        const attMap = {};
        attRes.data.forEach((a) => {
          attMap[a.registration.id] = a.present;
        });
        const combined = confirmed.map((r) => ({
          registration: r,
          present: attMap[r.id],
        }));
        setRows(combined);
      }
    );
  };

  const handleWorkshopChange = (e) => {
    const id = e.target.value;
    setWorkshopId(id);
    loadData(id);
  };

  const handleGenerate = (registrationId) => {
    setError("");
    setSuccess("");
    generateCertificate(registrationId)
      .then(() => {
        setSuccess("Certificate generated successfully");
        loadData(workshopId);
      })
      .catch((err) => setError(err.response?.data?.message || "Failed to generate certificate"));
  };

  return (
    <div>
      <div className="card">
        <h2>Certificate Generation</h2>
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
          <h2>Eligible Students (Payment Confirmed)</h2>
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Attendance</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(({ registration, present }) => (
                <tr key={registration.id}>
                  <td>{registration.student?.name}</td>
                  <td>
                    {present === undefined ? (
                      <span className="badge PENDING_PAYMENT">NOT MARKED</span>
                    ) : present ? (
                      <span className="badge CONFIRMED">PRESENT</span>
                    ) : (
                      <span className="badge CANCELLED">ABSENT</span>
                    )}
                  </td>
                  <td>
                    {present ? (
                      <>
                        <button
                          className="btn small"
                          onClick={() => handleGenerate(registration.id)}
                        >
                          Generate
                        </button>
                        <a
                          className="btn small secondary"
                          href={downloadCertificateUrl(registration.id)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Download
                        </a>
                      </>
                    ) : (
                      <span style={{ fontSize: 12, color: "#9ca3af" }}>
                        Requires attendance = present
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {rows.length === 0 && <tr><td colSpan="3">No confirmed registrations for this workshop.</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
