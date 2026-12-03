import { useState, useEffect } from "react";
import type { FormEvent, ChangeEvent } from "react";
import type { Student } from "./types";

interface StudentFormData {
  studentId: string;
  fullName: string;
  email: string;
  grade: string;
}

interface StudentFormProps {
  onAddStudent: (student: Student) => void;
  onUpdateStudent: (student: Student) => void;
  editingStudent: Student | null;
  onCancelEdit: () => void;
}

export default function StudentForm({ 
  onAddStudent, onUpdateStudent, editingStudent, onCancelEdit 
}: StudentFormProps) {
  
  const [form, setForm] = useState<StudentFormData>({
    studentId: "", fullName: "", email: "", grade: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (editingStudent) {
      setForm({
        studentId: editingStudent.studentId,
        fullName: editingStudent.fullName,
        email: editingStudent.email,
        grade: editingStudent.grade,
      });
    } else {
      setForm({ studentId: "", fullName: "", email: "", grade: "" });
    }
  }, [editingStudent]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);

    if (!form.studentId.trim() || !form.fullName.trim() || !form.email.trim() || !form.grade.trim()) {
      return;
    }

    if (editingStudent) {
      onUpdateStudent({
        id: editingStudent.id,
        studentId: form.studentId.trim(),
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        grade: form.grade.trim(),
      });
    } else {
      onAddStudent({
        id: Date.now(),
        studentId: form.studentId.trim(),
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        grade: form.grade.trim(),
      });
    }

    setForm({ studentId: "", fullName: "", email: "", grade: "" });
    setSubmitted(false);
  }

  return (
    <div className="card">
      <h2>{editingStudent ? "Edit Student" : "Student Registration"}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Student ID</label>
          <input name="studentId" type="text" value={form.studentId} onChange={handleChange} placeholder="Enter student ID" />
        </div>
        <div className="form-group">
          <label>Full Name</label>
          <input name="fullName" type="text" value={form.fullName} onChange={handleChange} placeholder="Enter full name" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter email" />
        </div>
        <div className="form-group">
          <label>Grade (Class)</label>
          <input name="grade" type="text" value={form.grade} onChange={handleChange} placeholder="Enter grade (e.g., 10, 11, 12)" />
        </div>
        <div className="form-buttons">
          <button type="submit" className="submit-btn">
            {editingStudent ? "Update Student" : "Register Student"}
          </button>
          {editingStudent && (
            <button type="button" className="cancel-btn" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
        </div>
        {submitted && (!form.studentId || !form.fullName || !form.email || !form.grade) && (
          <p className="helper-text">Please complete the form correctly</p>
        )}
      </form>
    </div>
  );
}