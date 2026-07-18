import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getRegistrations, payForRegistration } from "../api/api";

export default function PaymentPage() {
  const { registrationId } = useParams();
  const navigate = useNavigate();
  const [registration, setRegistration] = useState(null);
  const [method, setMethod] = useState("UPI");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getRegistrations().then((res) => {
      const reg = res.data.find((r) => String(r.id) === String(registrationId));
      setRegistration(reg);
    });
  }, [registrationId]);

  const handlePay = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    payForRegistration(registrationId, method)
      .then((res) => {
        setSuccess(`Payment successful! Transaction ID: ${res.data.transactionId}`);
      })
      .catch((err) => setError(err.response?.data?.message || "Payment failed"))
      .finally(() => setLoading(false));
  };

  if (!registration) {
    return <div className="card"><p>Loading registration details...</p></div>;
  }

  return (
    <div className="card" style={{ maxWidth: 480 }}>
      <h2>Complete Payment</h2>
      {error && <div className="alert error">{error}</div>}
      {success && (
        <div>
          <div className="alert success">{success}</div>
          <button className="btn" onClick={() => navigate("/registrations")}>Back to Registrations</button>
        </div>
      )}
      {!success && (
        <>
          <p><strong>Student:</strong> {registration.student?.name}</p>
          <p><strong>Workshop:</strong> {registration.workshop?.title}</p>
          <p><strong>Amount Due:</strong> ₹{registration.workshop?.fee}</p>
          <form onSubmit={handlePay}>
            <div className="field">
              <label>Payment Method</label>
              <select value={method} onChange={(e) => setMethod(e.target.value)}>
                <option value="UPI">UPI</option>
                <option value="CARD">Card</option>
                <option value="NETBANKING">Net Banking</option>
                <option value="CASH">Cash</option>
              </select>
            </div>
            <button className="btn success" type="submit" disabled={loading}>
              {loading ? "Processing..." : `Pay ₹${registration.workshop?.fee}`}
            </button>
          </form>
        </>
      )}
      <div style={{ marginTop: 14 }}>
        <Link to="/registrations">← Back to Registrations</Link>
      </div>
    </div>
  );
}
