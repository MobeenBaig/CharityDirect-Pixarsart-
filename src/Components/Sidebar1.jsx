// Sidebar.js
import React from "react";
import bgImage from "../assets/bg2.png";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const SidebarContent = () => (
  
  <>
  
    <img src={logo} alt="Logo" style={{ marginLeft: "24px", marginTop: "24px" }} />
    <div style={{
      width: "271px", height: "446px", color: "white",
      display: "flex", flexDirection: "column",
      marginLeft: "24px",
      marginTop: "clamp(1.5rem, -0.109rem + 3.0075vw, 3.5rem)"
    }}>
      {[
        "Dashboard",
        "Financial Advisors",
        "Clients",
        "Charity Partners",
        "Donation Check",
        "Users",
        "Roles",
      ].map((menuItem, idx) => (
        <div key={idx} id="menu" style={{
          height: "56px", width: "265px", borderRadius: "40px",
          display: "flex", alignItems: "center"
        }}>
          onClick={() => {
  if (menuItem === "Dashboard") {
    navigate("/");
  } else if (menuItem === "Financial Advisors") {
    navigate("/financial-advisors");
  }
  // Add more routes if needed, e.g.:
  // else if (menuItem === "Clients") {
  //   navigate("/clients");
  // }
}}
          <p style={{
            marginLeft: "24px", fontSize: "16px", marginTop: 0, marginBottom: 0
          }}>{menuItem}</p>
        </div>
      ))}
    </div>

    <div style={{
      width: "236px", height: "107px", color: "white",
      display: "flex", flexDirection: "column",
      marginTop: "clamp(0rem, -9.5926rem + 14.1917vw, 14.4375rem)",
      marginLeft: "24px"
    }}>
      <div style={{ width: "141px", fontSize: "14px", height: "59px" }}>
        <p style={{ height: "9px", margin: 0, lineHeight: "100%", textDecoration: "underline" }}>Contact Support</p>
        <p style={{ height: "9px", marginTop: "16px", lineHeight: "100%", textDecoration: "underline" }}>Privacy Policy</p>
        <p style={{ height: "9px", marginTop: "16px", fontSize: "12px", lineHeight: "100%", textDecoration: "underline" }}>Terms and Conditions</p>
      </div>
      <div style={{ width: "236px", height: "8px", marginTop: "40px" }}>
        <p style={{ fontSize: "12px", lineHeight: "100%" }}>© 2025 charitydirect LLC. All rights reserved.</p>
      </div>
    </div>
  </>
);

const Sidebar = ({ isOverlay = false }) => {
  const baseStyle = {
    width: isOverlay ? "280px" : "320px",
    height: "100vh",
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    borderRight: "1px solid #ccc",
    zIndex: isOverlay ? 9998 : "auto",
    padding: isOverlay ? "1rem" : 0,
    overflowY: isOverlay ? "auto" : "hidden",
  };

  return (
    
    <div
      className={isOverlay ? "d-lg-none position-fixed top-0 start-0 h-100" : "d-none d-lg-block"}
      style={baseStyle}
    >
      <SidebarContent />
    </div>
  );
};

export default Sidebar;
