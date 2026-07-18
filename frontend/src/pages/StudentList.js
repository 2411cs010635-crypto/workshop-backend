import React, { useEffect, useState } from "react";
import { getStudents, createStudent, updateStudent, deleteStudent } from "../api/api";

const emptyForm = { name: "", email: "", phone: "", college: "" };

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const load = () => {
    getStudents()
      .then((res) => setStudents(res.data))
      .catch(() => setError("Failed to load students"));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const action = editingId ? updateStudent(editingId, form) : createStudent(form);
    action
      .then(() => {
        setSuccess(editingId ? "Student updated" : "Student registered");
        resetForm();
        load();
      })
      .catch((err) => setError(err.response?.data?.message || "Operation failed"));
  };

  const handleEdit = (s) => {
    setForm({ name: s.name || "", email: s.email || "", phone: s.phone || "", college: s.college || "" });
    setEditingId(s.id);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this student?")) return;
    deleteStudent(id)
      .then(() => load())
      .catch((err) => setError(err.response?.data?.message || "Delete failed"));
  };

  return (
    <div>
      <div className="card">
        <h2>{editingId ? "Edit Student" : "Add Student"}</h2>
        {error && <div className="alert error">{error}</div>}
        {success && <div className="alert success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="grid-2">
            <div className="field">
              <label>Name</label>
              <input name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} />
            </div>
            <div className="field">
              <label>College</label>
              <input name="college" value={form.college} onChange={handleChange} />
            </div>
          </div>
          <button className="btn" type="submit">{editingId ? "Update" : "Add Student"}</button>
          {editingId && (
            <button type="button" className="btn secondary" style={{ marginLeft: 8 }} onClick={resetForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h2>All Students</h2>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>College</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>{s.phone}</td>
                <td>{s.college}</td>
                <td>
                  <button className="btn small secondary" onClick={() => handleEdit(s)}>Edit</button>
                  <button className="btn small danger" onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {students.length === 0 && <tr><td colSpan="5">No students yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
