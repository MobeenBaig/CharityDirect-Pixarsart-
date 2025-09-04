import React from 'react'
import Sidebar from '../Components/Sidebar'
import SidebarContent from '../Components/SidebarContent';
import bgImage from "../assets/bg2.png";
import CustomNavbar from '../Components/CustomNavbar';
import { useState } from 'react';
import "./AddAdvisor.css";


export default function () {



 const data = {
    "California": ["Los Angeles", "San Francisco", "San Diego", "Sacramento", "San Jose"],
    "Texas": ["Houston", "Dallas", "Austin", "San Antonio", "Fort Worth"],
    "Florida": ["Miami", "Orlando", "Tampa", "Jacksonville", "Tallahassee"],
    "New York": ["New York City", "Buffalo", "Rochester", "Albany", "Syracuse"],
    "Illinois": ["Chicago", "Springfield", "Naperville", "Peoria", "Aurora"],
  };

  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Handle state change
  const handleStateChange = (e) => {
    setSelectedState(e.target.value);
    setSelectedCity(""); // Reset city when state changes
  };

  // Handle city change
  const handleCityChange = (e) => {
    const city = e.target.value;
    setSelectedCity(city);

    // Find state from city
    for (const [state, cities] of Object.entries(data)) {
      if (cities.includes(city)) {
        setSelectedState(state);
        break;
      }
    }
  };
















     const [sidebarVisible, setSidebarVisible] = React.useState(false);
          const toggleSidebar = () => setSidebarVisible(!sidebarVisible);
    
  return (
    
    <div style={{height:'100vh' , width:'100%'  , display:'flex'  , overflow:'hidden' ,   backgroundColor: '#ECF7FF',  }} >

        

            <button
        className="btn btn-primary d-lg-none position-fixed"
        style={{
          top: 33,
          left: 20,
          zIndex: 9999,
          borderRadius: "50%",
          width: "40px",
          height: "40px",
          padding: 0,
          fontSize: "24px",
          lineHeight: "24px"
        }}
        onClick={toggleSidebar}
      >
        =
      </button>

        <div className="d-none d-lg-block"   >
            <Sidebar/>
            </div>
            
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
  {/* <MobileSidebar/> */}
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
<div style={{display:'flex' , flexDirection:'column', overflow:'auto' , width:'100%' , height:'100%' , backgroundColor:'#ECF7FF'  }} >

    <CustomNavbar/>
<div className="min-h-1200" style={{height:'100%'  , width:'100%' ,paddingLeft: 24, paddingRight: 24 , paddingBottom:'40px',display:'flex'   }} >
        <div style={{height:'100%', borderRadius:'40px' , width:'100%' , backgroundColor:'white' , display:'flex' , flexDirection:'column' , paddingLeft: 40 , paddingRight: 40 }} >

            <div style={{height:'24px' , width:'283px', marginBottom:'24px' , marginTop: "40px"  ,display:'flex' ,  }}>
                <p style={{fontSize:'clamp(1.125rem, 1.05rem + 0.375vw, 1.5rem)', lineHeight:'120%' }} >Add New Financial Advisor</p>
            </div>
            <div style={{width:"100%", height:'1px' , backgroundColor:'#D6E7FF'  }} >

            </div>
           <div className=" mt-3">
  <div className="row g-3"  > 
    {/* First Column */}
    <div className="col-12 col-md-4"  >
      <div className="d-flex flex-column justify-content-between">
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>First Name</div>
        <div style={{ height: '48px', display: 'flex', borderRadius: '28px' }}>
          <input
            type="text"
            placeholder="Marguerite"
            className="form-control"
            style={{
              borderRadius: '28px',
              paddingLeft: '24px',
              border: 'none',
              backgroundColor: '#ECF7FF',
              height: '48px'
            }}
          />
        </div>
      </div>
    </div>

    {/* Second Column */}
    <div className="col-12 col-md-4">
      <div className="d-flex flex-column justify-content-between">
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Middle Name</div>
        <div style={{ height: '48px', display: 'flex', borderRadius: '28px' }}>
          <input
            type="text"
            placeholder="Marguerite"
            className="form-control"
            style={{
              borderRadius: '28px',
              paddingLeft: '24px',
              border: 'none',
              backgroundColor: '#ECF7FF',
              height: '48px'
            }}
          />
        </div>
      </div>
    </div>

    {/* Third Column */}
    <div className="col-12 col-md-4">
      <div className="d-flex flex-column justify-content-between">
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Last Name</div>
        <div style={{ height: '48px', display: 'flex', borderRadius: '28px' }}>
          <input
            type="text"
            placeholder="Marguerite"
            className="form-control"
            style={{
              borderRadius: '28px',
              paddingLeft: '24px',
              border: 'none',
              backgroundColor: '#ECF7FF',
              height: '48px'
            }}
          />
        </div>
      </div>
    </div>
  </div>
</div>





             <div className=" mt-3">
  <div className="row g-3"> 
    {/* First Column - State */}
    <div className="col-12 col-md-4">
      <div className="d-flex flex-column justify-content-between">
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>State</div>
        <div style={{ height: '48px', display: 'flex', borderRadius: '28px' }}>
          <select
            className="form-control"
            value={selectedState}
            onChange={handleStateChange}
            style={{
              borderRadius: '28px',
              paddingLeft: '24px',
              border: 'none',
              backgroundColor: '#ECF7FF',
              height: '48px'
            }}
          >
            <option value="">Select State</option>
            {Object.keys(data).map((state) => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>
      </div>
    </div>

    {/* Second Column - City */}
    <div className="col-12 col-md-4">
  <div className="d-flex flex-column justify-content-between">
    <div style={{ fontSize: '12px', marginBottom: '10px' }}>City</div>
    <div style={{ height: '48px', display: 'flex', borderRadius: '28px' }}>
      <select
        className="form-control"
        value={selectedCity}
        onChange={handleCityChange}
        style={{
          borderRadius: '28px',
          paddingLeft: '24px',
          border: 'none',
          backgroundColor: '#ECF7FF',
          height: '48px'
        }}
      >
        <option value="">Select City</option>
        {Object.entries(data).map(([state, cities]) =>
          cities.map((city) => (
            <option key={city} value={city}>{city}</option>
          ))
        )}
      </select>
    </div>
  </div>
</div>

    {/* Third Column - Email */}
    <div className="col-12 col-md-4">
      <div className="d-flex flex-column justify-content-between">
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Email</div>
        <div style={{ height: '48px', display: 'flex', borderRadius: '28px' }}>
          <input
            type="text"
            placeholder="Marguerite"
            className="form-control"
            style={{
              borderRadius: '28px',
              paddingLeft: '24px',
              border: 'none',
              backgroundColor: '#ECF7FF',
              height: '48px'
            }}
          />
        </div>
      </div>
    </div>
  </div>
</div>




            <div className="" style={{ marginTop: '20px' }}>
  <div className="row" style={{ height: '164px' }}>

    {/* Left side: inputs */}
    <div className="col-12 col-md-8 d-flex flex-column justify-content-between" style={{ gap: '12px' }}>
      <div className="row g-3" style={{ height: '72px' }}>
        <div className="col-6 d-flex flex-column justify-content-between">
          <div style={{ fontSize: '12px', marginBottom: '10px' }}>Firm Name</div>
          <input
            placeholder="Marguerite"
            type="text"
            className="form-control"
            style={{
              height: '48px',
              borderRadius: '28px',
              paddingLeft: '24px',
              backgroundColor: '#ECF7FF',
              border: 'none',
            }}
          />
        </div>

        <div className="col-6 d-flex flex-column justify-content-between">
          <div style={{ fontSize: '12px', marginBottom: '10px' }}>Designation</div>
          <input
            placeholder="Marguerite"
            type="text"
            className="form-control"
            style={{
              height: '48px',
              borderRadius: '28px',
              paddingLeft: '24px',
              backgroundColor: '#ECF7FF',
              border: 'none',
            }}
          />
        </div>
      </div>

      <div className="d-flex flex-column justify-content-between" style={{ height: '82px' }}>
        <div style={{ fontSize: '12px', marginBottom: '10px' , marginTop:'10px' }}>Discloser Disclaimer</div>
        <input
          placeholder="Marguerite"
          type="text"
          className="form-control"
          style={{
            height: '48px',
            borderRadius: '28px',
            paddingLeft: '24px',
            backgroundColor: '#ECF7FF',
            border: 'none',
          }}
        />
      </div>
    </div>

    {/* Right side: file upload */}
    <div className="col-12 col-md-4 d-flex flex-column gap-2" style={{ paddingLeft: '12px' , height:'164px' }}>
      <div style={{ fontSize: '12px' , fontWeight:'500'  }}>Firm Logo</div>
      <div
        style={{
          height: '140px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#ECF7FF',
          borderRadius: '28px',
          
        }}
      >
        <img   />
        <input
          type="file"
          accept="image/*"
          style={{
            width: '100%',
            borderRadius: '28px',
            paddingLeft: '24px',
            border: 'none',
          }}
        />
      </div>
    </div>
  </div>
</div>




            <div style={{display:'flex' , flexDirection:'row', justifyContent: 'space-between' , alignItems:'flex-end' , height:'100%' , width:'100%' , marginBottom:'40px' , marginTop:'30px'   }} >
                <div className="d-none d-md-block" >Login credentials and a secure access link will be automatically sent to the advisor via email after account creation.</div>
            
            
            <div className="d-flex" style={{ gap: '12px' }}>
  <button
    className="btn"
    style={{ width: 'clamp(4.375rem, 4.15rem + 1.125vw, 5.5rem)', height: '48px' , borderRadius:'28px' , backgroundColor:'#D6E7FF' }}
  >
    Close
  </button>
  <button
    className="btn "
    style={{ width: 'clamp(8.75rem, 8.5875rem + 0.8125vw, 9.5625rem)', height: '48px' , borderRadius:'28px', color:'white' , background: 'linear-gradient(to left, #003276, #005DDC)'}}
  >
    Create Advisor
  </button>
</div>
            </div>
            
        </div>
    </div>
    </div>

    </div>
    



  )
}
