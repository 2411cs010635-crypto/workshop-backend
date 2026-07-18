import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

// ---------- Students ----------
export const getStudents = () => api.get("/students");
export const getStudent = (id) => api.get(`/students/${id}`);
export const createStudent = (data) => api.post("/students", data);
export const updateStudent = (id, data) => api.put(`/students/${id}`, data);
export const deleteStudent = (id) => api.delete(`/students/${id}`);

// ---------- Workshops ----------
export const getWorkshops = () => api.get("/workshops");
export const getWorkshop = (id) => api.get(`/workshops/${id}`);
export const createWorkshop = (data) => api.post("/workshops", data);
export const updateWorkshop = (id, data) => api.put(`/workshops/${id}`, data);
export const deleteWorkshop = (id) => api.delete(`/workshops/${id}`);

// ---------- Registrations ----------
export const getRegistrations = () => api.get("/registrations");
export const getRegistrationsByStudent = (studentId) =>
  api.get(`/registrations/student/${studentId}`);
export const getRegistrationsByWorkshop = (workshopId) =>
  api.get(`/registrations/workshop/${workshopId}`);
export const registerForWorkshop = (studentId, workshopId) =>
  api.post("/registrations", { studentId, workshopId });
export const cancelRegistration = (id) => api.put(`/registrations/${id}/cancel`);

// ---------- Payments ----------
export const getPayments = () => api.get("/payments");
export const getPaymentByRegistration = (registrationId) =>
  api.get(`/payments/registration/${registrationId}`);
export const payForRegistration = (registrationId, method) =>
  api.post("/payments/pay", { registrationId, method });

// ---------- Attendance ----------
export const getAttendanceByWorkshop = (workshopId) =>
  api.get(`/attendance/workshop/${workshopId}`);
export const markAttendance = (registrationId, present) =>
  api.post("/attendance/mark", { registrationId, present });

// ---------- Certificates ----------
export const generateCertificate = (registrationId) =>
  api.post(`/certificates/generate/${registrationId}`);
export const getCertificateByRegistration = (registrationId) =>
  api.get(`/certificates/registration/${registrationId}`);
export const downloadCertificateUrl = (registrationId) =>
  `${API_BASE_URL}/certificates/download/${registrationId}`;

export default api;
