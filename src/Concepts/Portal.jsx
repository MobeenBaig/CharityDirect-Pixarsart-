import React, { useState } from "react";
import ReactDOM from "react-dom";

// Modal component using portal
const Modal = ({ children, onClose }) => {
  return ReactDOM.createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ background: "white", padding: "20px" }}>
        {children}
        <button onClick={onClose}>Close</button>
      </div>
    </div>,
    document.getElementById("modal-root") // portal container
  );
};

// Main Portal component
const Portal = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <div>
      <h1>React Portal Demo</h1>
      <button onClick={() => setShowModal(true)}>Open Modal</button>
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <h2>Hello from Modal!</h2>
        </Modal>
      )}
    </div>
  );
};

export default Portal;
