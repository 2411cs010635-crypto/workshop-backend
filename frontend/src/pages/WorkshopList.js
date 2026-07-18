import React, { useEffect, useState } from "react";
import {
  getWorkshops,
  createWorkshop,
  updateWorkshop,
  deleteWorkshop,
} from "../api/api";

const emptyForm = {
  title: "",
  description: "",
  instructor: "",
  workshopDate: "",
  venue: "",
  fee: "",
  capacity: "",
  status: "UPCOMING",
};

export default function WorkshopList() {
  const [workshops, setWorkshops] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = () => {
    getWorkshops()
      .then((res) => setWorkshops(res.data))
      .catch(() => setError("Failed to load workshops"));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const payload = { ...form, fee: parseFloat(form.fee), capacity: parseInt(form.capacity, 10) };

    const action = editingId ? updateWorkshop(editingId, payload) : createWorkshop(payload);
    action
      .then(() => {
        setSuccess(editingId ? "Workshop updated" : "Workshop created");
        resetForm();
        load();
      })
      .catch((err) => setError(err.response?.data?.message || "Operation failed"));
  };

  const handleEdit = (w) => {
    setForm({
      title: w.title || "",
      description: w.description || "",
      instructor: w.instructor || "",
      workshopDate: w.workshopDate || "",
      venue: w.venue || "",
      fee: w.fee ?? "",
      capacity: w.capacity ?? "",
      status: w.status || "UPCOMING",
    });
    setEditingId(w.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this workshop?")) return;
    deleteWorkshop(id)
      .then(() => load())
      .catch((err) => setError(err.response?.data?.message || "Delete failed"));
  };

  return (
    <div>
      <div className="card">
        <h2>{editingId ? "Edit Workshop" : "Create Workshop"}</h2>
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="field">
              <label>Title</label>
              <input name="title" value={form.title} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Instructor</label>
              <input name="instructor" value={form.instructor} onChange={handleChange} />
            </div>
            <div className="field">
              <label>Workshop Date</label>
              <input type="date" name="workshopDate" value={form.workshopDate} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Venue</label>
              <input name="venue" value={form.venue} onChange={handleChange} />
            </div>
            <div className="field">
              <label>Fee (₹)</label>
              <input type="number" step="0.01" name="fee" value={form.fee} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Capacity</label>
              <input type="number" name="capacity" value={form.capacity} onChange={handleChange} />
            </div>
            <div className="field">
              <label>Status</label>
              <select name="status" value={form.status} onChange={handleChange}>
                <option value="UPCOMING">UPCOMING</option>
                <option value="ONGOING">ONGOING</option>
                <option value="COMPLETED">COMPLETED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>
          </div>
          <div className="field">
            <label>Description</label>
            <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
          </div>
          <button className="btn" type="submit">
            {editingId ? "Update Workshop" : "Create Workshop"}
          </button>
          {editingId && (
            <button type="button" className="btn secondary" style={{ marginLeft: 8 }} onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h2>All Workshops</h2>
        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Instructor</th>
              <th>Fee</th>
              <th>Seats</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {workshops.map((w) => (
              <tr key={w.id}>
                <td>{w.title}</td>
                <td>{w.workshopDate}</td>
                <td>{w.instructor}</td>
                <td>₹{w.fee}</td>
                <td>{w.seatsFilled}/{w.capacity ?? "∞"}</td>
                <td><span className={`badge ${w.status}`}>{w.status}</span></td>
                <td>
                  <button className="btn small secondary" onClick={() => handleEdit(w)}>Edit</button>
                  <button className="btn small danger" onClick={() => handleDelete(w.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {workshops.length === 0 && (
              <tr><td colSpan="7">No workshops yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
