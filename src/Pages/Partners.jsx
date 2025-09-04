import React from 'react'
import Sidebar from '../Components/Sidebar'
import SidebarContent from '../Components/SidebarContent';
import bgImage from "../assets/bg2.png";
import CustomNavbar from '../Components/CustomNavbar';
import { FaFilter, FaPlus, FaSearch } from 'react-icons/fa';
import { Button } from "react-bootstrap";
import image from "../assets/image.png";
import image3 from "../assets/edit.png";

export default function Partners() {
  const [sidebarVisible, setSidebarVisible] = React.useState(false);
  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', width: '100%', backgroundColor: '#E8F2FF' }}>

      <div className="d-none d-lg-block"><Sidebar /></div>

      <button
        className="btn btn-primary d-lg-none position-fixed"
        style={{
          top: 33, left: 20, zIndex: 9999, borderRadius: "50%",
          width: "40px", height: "40px", padding: 0, fontSize: "24px", lineHeight: "24px"
        }}
        onClick={toggleSidebar}
      >=</button>

      <div
        className="d-lg-none position-fixed top-0 start-0 h-100"
        style={{
          width: "280px",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          borderRight: "1px solid #ccc",
          zIndex: 9998,
          padding: "1rem",
          transform: sidebarVisible ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease-in-out",
        }}
      >
        <SidebarContent />
      </div>

      {sidebarVisible && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{
            backgroundColor: "rgba(0,0,0,0.3)",
            zIndex: 9997,
            transition: "opacity 0.3s ease-in-out",
          }}
          onClick={() => setSidebarVisible(false)}
        />
      )}

      <div style={{ display: 'flex', overflowX:'auto', flexDirection: 'column', backgroundColor: '#E8F2FF', height: '100%', width: '100%', padding: '24px', paddingTop: '0px' }}>
        <CustomNavbar />

        {/* Pink container with single vertical scroll */}
        {/* Pink container with vertical + horizontal scroll */}
<div style={{
  display: 'flex',
  flexDirection: 'column',
  flex: 1,
  width: '100%',
  overflowY: 'auto',
  // overflowX: 'auto',   // ✅ allow horizontal scroll
  padding: '40px 40px 0 40px',
  backgroundColor: 'white',
  borderRadius: '40px',
}}>

  {/* Wrap everything in a minWidth so layout stays intact */}
  <div style={{ minWidth: '1155px'  }}>
    
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '24px' , }}>
      <h2 style={{ fontSize: '24px', margin: 0 , color:'#383F7A' }}>Charity Partners</h2>
      <div style={{ display: 'flex', gap: '12px', marginLeft: 'auto', alignItems: 'center' }}>
        <div style={{ display: 'flex', height:'48px', fontSize:'14px' , backgroundColor:'#E8F2FF' , alignItems: 'center', gap: '12px', borderRadius: '40px', padding: '4px', }}>
          <button style={{ border: 'none', width:'93px' , borderRadius: '40px', padding: '6px 12px', backgroundColor:'#003276', color:'white' }}>All</button>
          <div style={{ display: 'flex', gap: '15px', color: "#003276" , fontWeight:'bold' }}>
            <span>Cancer</span>
            <span>Children</span>
            <span>Development</span>
            <span>Human Services</span>
            <span>Religion</span>
            <span style={{marginRight:'20px'}} >Veterans</span>
          </div>
        </div>

        <Button
          variant="primary"
          style={{ backgroundColor: "#D6E7FF", height:'48px', color: "#003276", borderRadius: "28px", fontSize: '14px' }}
        >
          <FaPlus className="me-2" /> Add New Charity Partner
        </Button>

        <Button
          variant="light"
          style={{ borderRadius: "28px", backgroundColor: "#D6E7FF", color: "#003276", width: "48px", height: "48px" }}
        >
          <FaSearch />
        </Button>

        <Button
          variant="light"
          style={{ borderRadius: "28px", backgroundColor: "#D6E7FF", color: "#003276", width: "48px", height: "48px" }}
        >
          <FaFilter />
        </Button>
      </div>
    </div>

    <div style={{ width: "100%" , height: '1px', backgroundColor: '#D6E7FF', marginBottom: '24px' }} />

    {/* Partner cards */}
    {[1, 2, 3].map((_, idx) => (
      <div key={idx} style={{ display: 'flex' , marginTop:'12px', paddingBottom:'10px' , backgroundColor:'#E8F2FF', borderRadius:'40px' , flexDirection: 'column',  paddingTop:'30px', paddingRight:'40px' }}>

        <div style={{ display: 'flex' }}>
          <div>
            <img src={image} alt="partner" style={{ width: '164px', height: '104px', borderRadius: '12px', marginTop: '15px' }} />
          </div>

          <div style={{ width: '982px'  }}>
            <span style={{ fontSize: '24px',marginRight:'16px' }}>Feeding America</span>
            <span style={{ fontSize: '18px',marginRight:'16px' }}>Children | Educational Support</span>
            <span style={{ fontSize: '16px' }}>315 Leffler Parkways, Faheyborough 20071</span>
            <p style={{ margin: '0px', marginTop: '12px',fontSize: '18px' }}>Feeding America is a United States–based non-profit organization that is a nationwide network of more than 200  </p>
            <p style={{ margin: '0px',fontSize: '18px' }}>food banks that feed more than 46 million people through food pantries, soup kitchens, shelters, and other</p>
            <p style={{margin:'0px',fontSize: '18px'}}>community-based agencies.</p>         
          </div>

          <div style={{ marginLeft: 'auto'}}>
            <img src={image3} alt="edit" />
          </div>
        </div>

        <div style={{ width: '874px', display: 'flex', marginLeft: '165px', marginTop: '30px' }}>
          <span style={{ width: '150px', fontWeight:'bold' ,  display: 'block',fontSize: '18px', color:'#003276' }}>Mission:</span>
          <p>To empower underprivileged youth through free tutoring, mentorship, and access to school supplies.</p>
        </div>

        <div style={{ width: '874px', display: 'flex', marginLeft: '165px' }}>
          <span style={{ width: '150px', fontWeight:'bold' , display: 'block',fontSize: '18px', color:'#003276' }}>Results:</span>
          <p>Served 3,200 students across 18 schools in 2024.</p>
        </div>

        <div style={{ width: '874px', display: 'flex', marginLeft: '165px' }}>
          <span style={{ width: '150px', fontWeight:'bold' , display: 'block',fontSize: '18px' , color:'#003276' }}>Future Impact:</span>
          <p>Served 3,200 students across 18 schools in 2024.</p>
        </div>

      </div>
    ))}
  </div>
</div>


      </div>
    </div>
  )
}
