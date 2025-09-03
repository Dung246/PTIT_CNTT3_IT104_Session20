import React, { useState, useRef, useEffect } from "react";

function UseReducer() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isModalOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isModalOpen]);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Ứng dụng React với Modal và Focus Input</h2>
      <button onClick={openModal} style={{ padding: "10px", backgroundColor: "#4CAF50", color: "white" }}>
        Mở Modal
      </button>

      {isModalOpen && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <div style={{
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "8px",
            width: "300px",
            textAlign: "center"
          }}>
            <h3>Đăng nhập</h3>
            <input
              ref={inputRef}
              type="text"
              placeholder="Nhập tên người dùng"
              style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <br />
            <button onClick={closeModal} style={{ padding: "10px", backgroundColor: "#f44336", color: "white" }}>
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UseReducer;
