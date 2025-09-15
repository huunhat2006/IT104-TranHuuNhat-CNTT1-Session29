import React, { useState } from "react";
import { createStudent } from "../api/studentApi";

const StudentForm: React.FC<{ onSuccess: () => void }> = ({ onSuccess }) => {
  const [form, setForm] = useState({
    student_name: "",
    email: "",
    address: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent = {
      ...form,
      status: true,
      created_at: new Date().toISOString().split("T")[0],
    };
    await createStudent(newStudent);
    setForm({ student_name: "", email: "", address: "", phone: "" });
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "30px" }}>
      <h3>Thêm sinh viên mới</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
        <input
          type="text"
          name="student_name"
          placeholder="Tên sinh viên"
          value={form.student_name}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="address"
          placeholder="Địa chỉ"
          value={form.address}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="phone"
          placeholder="Số điện thoại"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <button type="submit" style={{ padding: "6px", background: "green", color: "white", border: "none" }}>
          Thêm
        </button>
      </div>
    </form>
  );
};

export default StudentForm;
