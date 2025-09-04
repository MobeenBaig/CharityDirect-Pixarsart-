// src/components/MobileSidebar.jsx
import "../Pages/Dashboard.css"
import React from "react";
import logo from "../assets/logo.png"; // adjust path if needed

const MobileSidebar = () => {
  return (
    <>
      <img src={logo} alt="Logo" style={{ marginLeft: "24px", marginTop: "24px" }} />

      <div
        style={{
          width: "271px",
          height: "446px",
          color: "white",
          display: "flex",
          flexDirection: "column",
          marginLeft: "24px",
          marginTop: "clamp(1.5rem, -0.109rem + 3.0075vw, 3.5rem)",
        }}
      >
        {[
          "Dashboard",
          "Financial Advisors",
          "Clients",
          "Charity Partners",
          "Donation Check",
          "Users",
          "Roles",
        ].map((menuItem, idx) => (
          <div
            key={idx}
            id="menu"
            style={{
              height: "56px",
              width: "clamp(12.5rem, 11.9625rem + 2.6875vw, 15.1875rem)",
              borderRadius: "40px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <p
              style={{
                marginLeft: "24px",
                fontSize: "16px",
                marginTop: 0,
                marginBottom: 0,
              }}
            >
              {menuItem}
            </p>
          </div>
        ))}
      </div>

      <div
        style={{
          width: "236px",
          height: "107px",
          color: "white",
          display: "flex",
          flexDirection: "column",
          marginTop: "clamp(0rem, -9.5926rem + 14.1917vw, 14.4375rem)",
          marginLeft: "24px",
        }}
      >
        <div style={{ width: "141px", fontSize: "14px", height: "59px" }}>
          <p style={{ height: "9px", margin: 0, lineHeight: "100%", textDecoration: "underline" }}>
            Contact Support
          </p>
          <p
            style={{
              height: "9px",
              marginTop: "16px",
              lineHeight: "100%",
              textDecoration: "underline",
            }}
          >
            Privacy Policy
          </p>
          <p
            style={{
              height: "9px",
              marginTop: "16px",
              fontSize: "12px",
              lineHeight: "100%",
              textDecoration: "underline",
            }}
          >
            Terms and Conditions
          </p>
        </div>

        <div style={{ width: "236px", height: "8px", marginTop: "40px" }}>
          <p style={{ fontSize: "12px", lineHeight: "100%" }}>
            © 2025 charitydirect LLC. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );
};

export default MobileSidebar;
