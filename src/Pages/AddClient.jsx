import React from 'react'
import Sidebar from '../Components/Sidebar'
import SidebarContent from '../Components/SidebarContent';
import bgImage from "../assets/bg2.png";
import CustomNavbar from '../Components/CustomNavbar';
import { useState } from 'react';
import "./AddAdvisor.css";
import "bootstrap-icons/font/bootstrap-icons.css";


export default function AddClient () {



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
    
    <div style={{height:'100vh' , width:'100%'  , display:'flex' ,      backgroundColor: '#ECF7FF',  }} >

        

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

        <div className="d-none d-lg-block">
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
<div style={{display:'flex' , flexDirection:'column' , width:'100%' , height:'100%' , backgroundColor:'#ECF7FF'  }} >

    <CustomNavbar/>
<div  style={{height:'100%'  , width:'100%' ,paddingLeft: 24, paddingRight: 24 , paddingBottom:'40px',display:'flex',overflowY: 'auto',   }} >
        <div style={{height:'100%', borderRadius:'40px' , width:'100%' , backgroundColor:'white' , display:'flex' , flexDirection:'column' , paddingLeft: 40 , paddingRight: 40 }} >
            <div style={{height:'24px' , width:'283px', marginBottom:'24px' , marginTop: "40px"  ,display:'flex' ,  }}>
                <p style={{fontSize:'clamp(1.125rem, 1.05rem + 0.375vw, 1.5rem)', lineHeight:'120%' }} >Add New Client</p>
            </div>
            <div style={{width:"100%", height:'1px' , backgroundColor:'#D6E7FF'  }} >

            </div>
                            <div style={{fontSize:'18px' , marginTop:'24px'  }} >Personal Information</div>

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
    <div style={{ fontSize: "12px", marginBottom: "10px" }}>Suffix</div>

    <div style={{ position: "relative", height: "48px" }}>
      <select
        className="form-control"
        value={selectedState}
        onChange={handleStateChange}
        style={{
          borderRadius: "28px",
          paddingLeft: "24px",
          paddingRight: "40px", // space for the icon
          border: "none",
          backgroundColor: "#ECF7FF",
          height: "48px",
          appearance: "none",       // hides default arrow
          WebkitAppearance: "none", // Safari/Chrome
          MozAppearance: "none",    // Firefox
        }}
      >
        <option value="">Suffix</option>
        {Object.keys(data).map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>

      {/* Custom arrow icon */}
      <i
        className="bi bi-chevron-down"
        style={{
          position: "absolute",
          right: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none", // so clicks go to select
          color: "#6c757d",
        }}
      ></i>
    </div>
  </div>
</div>


    {/* Second Column - City */}
    <div className="col-12 col-md-4">
  <div className="d-flex flex-column justify-content-between">
    <div style={{ fontSize: '12px', marginBottom: '10px' }}>E-mail</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Phone</div>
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
    <div style={{ fontSize: "12px", marginBottom: "10px" }}>Date</div>

    <div style={{ position: "relative", height: "48px" }}>
      <input
        type="text"
        placeholder='Date'
        className="form-control"
        style={{
          borderRadius: "28px",
          paddingLeft: "24px",
          paddingRight: "40px", // space for the icon
          border: "none",
          backgroundColor: "#ECF7FF",
          height: "48px",
        }}
      />

      {/* Calendar icon */}
      <i
        className="bi bi-calendar-event"
        style={{
          position: "absolute",
          right: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none",
          color: "#6c757d",
        }}
      ></i>
    </div>
  </div>
</div>


    {/* Second Column - City */}
    <div className="col-12 col-md-4">
  <div className="d-flex flex-column justify-content-between">
    <div style={{ fontSize: "12px", marginBottom: "10px" }}>Suffix</div>

    <div style={{ position: "relative", height: "48px" }}>
      <select
        className="form-control"
        value={selectedState}
        onChange={handleStateChange}
        style={{
          borderRadius: "28px",
          paddingLeft: "24px",
          paddingRight: "40px", // space for the icon
          border: "none",
          backgroundColor: "#ECF7FF",
          height: "48px",
          appearance: "none",       // hides default arrow
          WebkitAppearance: "none", // Safari/Chrome
          MozAppearance: "none",    // Firefox
        }}
      >
        <option value="">Suffix</option>
        {Object.keys(data).map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>

      {/* Custom arrow icon */}
      <i
        className="bi bi-chevron-down"
        style={{
          position: "absolute",
          right: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none", // so clicks go to select
          color: "#6c757d",
        }}
      ></i>
    </div>
  </div>
</div>

    {/* Third Column - Email */}
   <div className="col-12 col-md-4">
  <div className="d-flex flex-column justify-content-between">
    <div style={{ fontSize: "12px", marginBottom: "10px" }}>Suffix</div>

    <div style={{ position: "relative", height: "48px" }}>
      <select
        className="form-control"
        value={selectedState}
        onChange={handleStateChange}
        style={{
          borderRadius: "28px",
          paddingLeft: "24px",
          paddingRight: "40px", // space for the icon
          border: "none",
          backgroundColor: "#ECF7FF",
          height: "48px",
          appearance: "none",       // hides default arrow
          WebkitAppearance: "none", // Safari/Chrome
          MozAppearance: "none",    // Firefox
        }}
      >
        <option value="">Suffix</option>
        {Object.keys(data).map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>

      {/* Custom arrow icon */}
      <i
        className="bi bi-chevron-down"
        style={{
          position: "absolute",
          right: "16px",
          top: "50%",
          transform: "translateY(-50%)",
          pointerEvents: "none", // so clicks go to select
          color: "#6c757d",
        }}
      ></i>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Suffix</div>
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
    <div className="col-12 col-md-4 d-flex align-items-end ">
  {/* <div className="d-flex flex-column justify-content-between">
    <div style={{ fontSize: '12px', marginBottom: '10px' }}>E-mail</div>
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
  </div> */}
<div className="d-flex flex-column justify-content-between">
  <div  style={{fontSize:'12px'}} >Contributions are typically made with pre-tax dollars, and the Internal Revenue Code mandates that account holders begin taking RMDs by April 1 of the year following the year they reach age 73.</div>
    </div>
</div>

    {/* Third Column - Email */}
    <div className="col-12 col-md-4">
      <div className="d-flex flex-column justify-content-between">
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Phone</div>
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
    <div className="col-12 col-md-4 d-flex justify-content-between align-items-center">
  <div style={{fontSize:'12px' , marginTop:'20px' }} >Any Additional IRA(s)?</div>
  <div className="d-flex align-items-center" style={{ gap: '24px', marginTop:'20px' }}>
    <label className="d-flex align-items-center">
      <input type="checkbox" style={{ marginRight: '5px' }} />
      Yes
    </label>
    <label className="d-flex align-items-center">
      <input type="checkbox" style={{ marginRight: '5px' }} />
      No
    </label>
  </div>
</div>


    {/* Second Column - City */}
    <div className="col-12 col-md-4">
  <div className="d-flex flex-column justify-content-between">
    <div style={{ fontSize: '12px', marginBottom: '10px' }}>E-mail</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Phone</div>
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



<div style={{marginTop:'24px'}} >Spouse's Information</div>

<div className=" mt-3">
  <div className="row g-3"> 
    {/* First Column - State */}
    <div className="col-12 col-md-4">
      <div className="d-flex flex-column justify-content-between">
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Suffix</div>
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
    <div style={{ fontSize: '12px', marginBottom: '10px' }}>E-mail</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Phone</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Suffix</div>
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
    <div style={{ fontSize: '12px', marginBottom: '10px' }}>E-mail</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Phone</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Suffix</div>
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
    <div style={{ fontSize: '12px', marginBottom: '10px' }}>E-mail</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Phone</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Suffix</div>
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
    <div style={{ fontSize: '12px', marginBottom: '10px' }}>E-mail</div>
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
        <div style={{ fontSize: '12px', marginBottom: '10px' }}>Phone</div>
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
