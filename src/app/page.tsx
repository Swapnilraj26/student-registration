"use client";

import { useEffect, useState } from "react";
import RegistrationForm from "./components/RegistrationForm";
import StudentList from "./components/StudentList";

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  course: string;
  enrollmentDate: string;
}

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/students");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Failed to fetch students", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this student?")) return;
    
    try {
      const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
      if (res.ok) {
        fetchStudents();
      } else {
        alert("Failed to delete student");
      }
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  return (
    <main className="container">
      <h1 className="page-title">Student Portal</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "40px" }}>
        <div>
          <RegistrationForm onStudentAdded={fetchStudents} />
        </div>
        <div>
          <StudentList students={students} onDelete={handleDelete} loading={loading} />
        </div>
      </div>
    </main>
  );
}
