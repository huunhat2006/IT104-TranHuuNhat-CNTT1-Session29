import React from "react";

type Props = {
  id: number;
  onCancel: () => void;
  onConfirm: () => void;
};

const DeleteModal: React.FC<Props> = ({ id, onCancel, onConfirm }) => {
  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Xác nhận xoá</h3>
        <p>Bạn có chắc chắn muốn xoá sinh viên có ID {id} không?</p>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onCancel}>Huỷ</button>
          <button onClick={onConfirm} style={{ background: "red", color: "white", border: "none" }}>
            Xoá
          </button>
        </div>
      </div>
    </div>
  );
};

const overlayStyle = {
  position: "fixed" as const,
  top: 0, left: 0, right: 0, bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex", justifyContent: "center", alignItems: "center",
};

const modalStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "6px",
  minWidth: "300px",
};

export default DeleteModal;
