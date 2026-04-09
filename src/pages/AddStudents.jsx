// src/pages/AddStudents.jsx
import React, { useState, useEffect } from "react";
import "../styles/Forms.css";

const AddStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    regNo: "",
    password: "", // Required by backend
    department: "",
    year: ""
  });

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("sap_token");
      const response = await fetch("http://localhost:2026/api/admin/students", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setStudents(data);
      } else {
        setError("Failed to fetch students");
      }
    } catch (err) {
      setError("Network error fetching students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("sap_token");
      const response = await fetch("http://localhost:2026/api/admin/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          username: form.regNo,
          password: form.password,
          name: form.name,
          department: form.department,
          year: form.year
        })
      });

      if (response.ok) {
        setForm({ name: "", regNo: "", password: "", department: "", year: "" });
        fetchStudents(); // Refresh the list
        alert("Student added successfully!");
      } else {
        const errData = await response.json();
        alert(errData.message || "Failed to add student");
      }
    } catch (err) {
      alert("Error adding student. Please try again.");
    }
  };

  return (
    <div className="page-container">
      <h2>Add Students</h2>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Registration No (Username)
            <input
              name="regNo"
              value={form.regNo}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            Login Password
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="Min 6 chars"
            />
          </label>
          <label>
            Department
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="CSE / ECE / EEE"
            />
          </label>
        </div>
        <div className="form-row">
          <label>
            Year
            <input
              name="year"
              value={form.year}
              onChange={handleChange}
              placeholder="1 / 2 / 3 / 4"
            />
          </label>
        </div>
        <button type="submit" className="primary-btn">
          Add Student
        </button>
      </form>

      <h3 style={{ marginTop: "1.5rem" }}>Student List</h3>
      {loading ? (
        <p>Loading students...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Reg No</th>
              <th>Name</th>
              <th>Department</th>
              <th>Year</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.username}</td>
                <td>{s.name}</td>
                <td>{s.department || "-"}</td>
                <td>{s.year || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AddStudents;
