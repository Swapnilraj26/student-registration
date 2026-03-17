"use client";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  course: string;
  enrollmentDate: string;
}

export default function StudentList({ students, onDelete, loading }: { students: Student[], onDelete: (id: string) => void, loading: boolean }) {
  
  if (loading) {
    return <div style={{ textAlign: "center", padding: "40px", color: "var(--foreground)" }}>Loading students...</div>;
  }

  if (!students || students.length === 0) {
    return (
      <div className="glass-card" style={{ padding: "40px", textAlign: "center" }}>
        <h3 style={{ color: "var(--foreground)", marginBottom: "10px" }}>No Students Registered</h3>
        <p style={{ color: "#a1a1aa" }}>Register a student to see them appear here.</p>
      </div>
    );
  }

  return (
    <div className="glass-card" style={{ overflow: "hidden" }}>
      <div style={{ padding: "24px", borderBottom: "1px solid var(--card-border)" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "600" }}>Enrolled Students</h2>
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ background: "rgba(255,255,255,0.02)" }}>
              <th style={{ padding: "16px 24px", color: "#a1a1aa", fontWeight: "500", fontSize: "0.875rem" }}>Name</th>
              <th style={{ padding: "16px 24px", color: "#a1a1aa", fontWeight: "500", fontSize: "0.875rem" }}>Email</th>
              <th style={{ padding: "16px 24px", color: "#a1a1aa", fontWeight: "500", fontSize: "0.875rem" }}>Course</th>
              <th style={{ padding: "16px 24px", color: "#a1a1aa", fontWeight: "500", fontSize: "0.875rem" }}>Enrolled</th>
              <th style={{ padding: "16px 24px", color: "#a1a1aa", fontWeight: "500", fontSize: "0.875rem", textAlign: "right" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id} style={{ borderTop: "1px solid var(--card-border)", transition: "background 0.2s ease" }}
                  onMouseOver={(e) => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                  onMouseOut={(e) => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "16px 24px", fontWeight: "500" }}>{student.firstName} {student.lastName}</td>
                <td style={{ padding: "16px 24px", color: "#d4d4d8" }}>{student.email}</td>
                <td style={{ padding: "16px 24px" }}>
                  <span style={{ 
                    background: "rgba(99, 102, 241, 0.15)", 
                    color: "#818cf8", 
                    padding: "4px 12px", 
                    borderRadius: "9999px",
                    fontSize: "0.75rem",
                    fontWeight: "600"
                  }}>
                    {student.course}
                  </span>
                </td>
                <td style={{ padding: "16px 24px", color: "#a1a1aa", fontSize: "0.875rem" }}>
                  {new Date(student.enrollmentDate).toLocaleDateString()}
                </td>
                <td style={{ padding: "16px 24px", textAlign: "right" }}>
                  <button onClick={() => onDelete(student.id)} className="btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
