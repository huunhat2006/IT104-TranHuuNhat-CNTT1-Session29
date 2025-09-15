import React, { useEffect, useState } from "react";
import { getAllStudent, deleteStudent } from "../api/studentApi";
import DeleteModal from "./DeleteModal";
import StudentForm from "./StudentForm";

const StudentList: React.FC = () => {
  const [students, setStudents] = useState([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const fetchStudents = async () => {
    const data = await getAllStudent();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id: number) => {
    await deleteStudent(id);
    setSelectedId(null);
    fetchStudents();
  };

  return (
    <div>
      <StudentForm onSuccess={fetchStudents} />
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={thStyle}>Tên</th>
            <th style={thStyle}>Email</th>
            <th style={thStyle}>Địa chỉ</th>
            <th style={thStyle}>SĐT</th>
            <th style={thStyle}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s: any) => (
            <tr key={s.id}>
              <td style={tdStyle}>{s.student_name}</td>
              <td style={tdStyle}>{s.email}</td>
              <td style={tdStyle}>{s.address}</td>
              <td style={tdStyle}>{s.phone}</td>
              <td style={tdStyle}>
                <button onClick={() => setSelectedId(s.id)} style={{ background: "red", color: "white", border: "none", padding: "5px" }}>Xoá</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedId !== null && (
        <DeleteModal id={selectedId} onCancel={() => setSelectedId(null)} onConfirm={() => handleDelete(selectedId)} />
      )}
    </div>
  );
};

const thStyle = { border: "1px solid #ccc", padding: "8px", background: "#eee" };
const tdStyle = { border: "1px solid #ccc", padding: "8px" };

export default StudentList;
