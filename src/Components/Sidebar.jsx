import React from "react";
import bgImage from "../assets/bg2.png";
import SidebarContent from "./SidebarContent";

const Sidebar = ({ isOverlay = false }) => {
  const baseStyle = {
    width: isOverlay ? "280px" : "320px",
    height: "100%",
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    borderRight: "1px solid #ccc",
    zIndex: isOverlay ? 9998 : "auto",
    padding: isOverlay ? "1rem" : 0,
    overflowY: isOverlay ? "auto" : "hidden",
  };

  return (
    <div
      className={isOverlay ? "d-lg-none position-fixed top-0 start-0 " : "d-none d-lg-block" }
      style={baseStyle}
    >
      <SidebarContent />
    </div>
  );
};

export default Sidebar;
