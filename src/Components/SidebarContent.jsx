import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const SidebarContent = () => {
  const navigate = useNavigate();

  const menuItems = [
    "Dashboard",
    "Financial Advisors",
    "Clients",
    "Charity Partners",
    "Donation Check",
    "Users",
    "Roles",
  ];

  const logohome = () =>{
     navigate("/");
  }

  return (
    <>
      <img src={logo} onClick={logohome} alt="Logo" style={{ marginLeft: "24px", marginTop: "24px" , cursor:'pointer' }} />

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
        {menuItems.map((menuItem, idx) => (
          <div
            key={idx}
            id="menu"
            style={{
              height: "56px",
              width: "clamp(12.5rem, 11.6875rem + 4.0625vw, 16.5625rem)",
              borderRadius: "40px",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => {
              if (menuItem === "Dashboard") {
                navigate("/");
              } else if (menuItem === "Financial Advisors") {
                navigate("/financial-advisors");
              }
              else if (menuItem === "Clients") {
                navigate("/clients");
              }
              else if (menuItem === "Charity Partners") {
                navigate("/partners");
              }
               else if (menuItem === "Users") {
                navigate("/users");
              }
              else if (menuItem === "Roles") {
                navigate("/roles");
              }
               else if (menuItem === "Donation Check") {
                navigate("/advisors");
              }
              // add other routes if you want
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
          // marginBottom:'30px',
          marginLeft: "24px",
          bottom:'35px',
          marginTop:'clamp(0rem, -46.875rem + 46.875vw, 9.375rem)',
          
          position:'relative'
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
          <p style={{ fontSize: "12px", lineHeight: "100%" }}>© 2025 charitydirect LLC. All rights reserved.</p>
        </div>
      </div>
    </>
  );
};

export default SidebarContent;
