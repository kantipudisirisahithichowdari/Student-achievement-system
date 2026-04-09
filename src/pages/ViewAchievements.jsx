// src/pages/ViewAchievements.jsx
import React, { useContext, useState } from "react";
import "../styles/Forms.css";
import { AchievementContext } from "../context/AchievementContext";

const ViewAchievements = () => {
  const { achievements, loading, updateAchievementStatus, deleteAchievement } = useContext(AchievementContext);
  const [filter, setFilter] = useState("");

  const filtered = achievements.filter(
    (a) =>
      a.studentName.toLowerCase().includes(filter.toLowerCase()) ||
      a.studentId.includes(filter) ||
      a.title.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) return <div className="page-container"><p>Loading achievements...</p></div>;

  return (
    <div className="page-container">
      <div className="page-header-row" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Student Achievements</h2>
        <input
          type="text"
          placeholder="Search by name, ID or title..."
          className="search-input"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #ddd", width: "300px" }}
        />
      </div>

      <table className="table" style={{ marginTop: "1rem" }}>
        <thead>
          <tr>
            <th>Student</th>
            <th>Title</th>
            <th>Category</th>
            <th>Level</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>No achievements found.</td>
            </tr>
          ) : (
            filtered.map((a) => (
              <tr key={a.id}>
                <td>
                  <strong>{a.studentName}</strong>
                  <div style={{ fontSize: "0.8rem", color: "#666" }}>{a.studentId}</div>
                </td>
                <td>{a.title}</td>
                <td>{a.category}</td>
                <td>{a.level}</td>
                <td>{a.date}</td>
                <td>
                  <span className={`status-pill status-${(a.status || "Pending").toLowerCase()}`}>
                    {a.status || "Pending"}
                  </span>
                </td>
                <td>
                  {(a.status === "Pending" || !a.status) && (
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button 
                        onClick={() => updateAchievementStatus(a.id, "Approved")}
                        className="primary-btn"
                        style={{ padding: "4px 8px", fontSize: "0.75rem", width: "auto", backgroundColor: "#059669" }}
                      >
                        Approve
                      </button>
                      <button 
                        onClick={() => updateAchievementStatus(a.id, "Rejected")}
                        className="secondary-btn"
                        style={{ padding: "4px 8px", fontSize: "0.75rem", width: "auto", backgroundColor: "#dc2626", color: "white", border: "none" }}
                      >
                        Reject
                      </button>
                    </div>
                  )}
                  <button 
                    onClick={() => deleteAchievement(a.id)}
                    className="secondary-btn"
                    style={{ padding: "4px 8px", fontSize: "0.75rem", width: "auto", backgroundColor: "#374151", color: "white", border: "none", marginLeft: "0.5rem" }}
                  >
                    Delete
                  </button>
                  {a.status === "Approved" && <span style={{ color: "#059669", fontSize: "0.8rem", marginLeft: "0.5rem" }}>Approved ✅</span>}
                  {a.status === "Rejected" && <span style={{ color: "#dc2626", fontSize: "0.8rem" }}>Rejected ❌</span>}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ViewAchievements;
