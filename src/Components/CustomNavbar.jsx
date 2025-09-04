import React from 'react';
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";

const CustomNavbar = () => {
  return (
    <nav className="navbar px-4 py-3" style={{ backgroundColor: "#E8F2FF", height: "96px" , width:'100%' }}>
      <div className="ms-auto d-flex align-items-center gap-3">
        <img id="img1" src={logo1} alt="Logo1" height="40" />
        <img id="img2" src={logo2} alt="Logo2" height="40" />
        <img id="img3" src={logo3} alt="Logo3" height="40" />
      </div>
    </nav>
  );
};

export default CustomNavbar;