"use client";

import { useState } from "react";

export default function RegistrationForm({ onStudentAdded }: { onStudentAdded: () => void }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    course: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to register student");
      }

      setSuccess("Student registered successfully!");
      setFormData({ firstName: "", lastName: "", email: "", course: "" });
      onStudentAdded();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="glass-card" style={{ padding: "30px", marginBottom: "40px" }}>
      <h2 style={{ marginBottom: "20px", fontSize: "1.5rem", fontWeight: "600" }}>Register New Student</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
          <div>
            <label className="label">First Name</label>
            <input name="firstName" value={formData.firstName} onChange={handleChange} className="input-field" required />
          </div>
          <div>
            <label className="label">Last Name</label>
            <input name="lastName" value={formData.lastName} onChange={handleChange} className="input-field" required />
          </div>
        </div>
        <div>
          <label className="label">Email Address</label>
          <input name="email" type="email" value={formData.email} onChange={handleChange} className="input-field" required />
        </div>
        <div>
          <label className="label">Course</label>
          <input name="course" value={formData.course} onChange={handleChange} className="input-field" required placeholder="e.g. Computer Science" />
        </div>
        
        {error && <div style={{ color: "var(--error)", fontSize: "0.875rem" }}>{error}</div>}
        {success && <div style={{ color: "var(--success)", fontSize: "0.875rem" }}>{success}</div>}
        
        <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop: "10px" }}>
          {loading ? "Registering..." : "Register Student"}
        </button>
      </form>
    </div>
  );
}
