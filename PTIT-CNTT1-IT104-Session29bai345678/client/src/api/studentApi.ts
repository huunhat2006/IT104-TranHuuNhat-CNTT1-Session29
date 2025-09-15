import axios from "axios";

const API_URL = "http://localhost:3001/student";

export const getAllStudent = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi lấy danh sách sinh viên:", error);
    return [];
  }
};

export const createStudent = async (student: any) => {
  try {
    const response = await axios.post(API_URL, student);
    return response.data;
  } catch (error) {
    console.error("Lỗi khi tạo sinh viên:", error);
  }
};

export const deleteStudent = async (id: number) => {
  try {
    await axios.delete(`${API_URL}/${id}`);
  } catch (error) {
    console.error("Lỗi khi xoá sinh viên:", error);
  }
};
