import { Button } from 'bootstrap/dist/js/bootstrap.bundle.min'
import React from 'react'
import bgImage from "../assets/bg2.png";

import "./Client.css";
import CustomNavbar from "../Components/CustomNavbar";
import Sidebar from '../Components/Sidebar';
import SidebarContent from '../Components/SidebarContent';

export default function ClientProfile() {
  const [sidebarVisible, setSidebarVisible] = React.useState(false);
        const toggleSidebar = () => setSidebarVisible(!sidebarVisible);
  return (


        <div style={{height:'100vh' , width:'100%', display:'flex' , backgroundColor:'#E8F2FF'   }} >
        
        <div className="d-none d-xxl-block" >
            <Sidebar/>
            </div>
        


         <button
        className="btn btn-primary d-xxl-none position-fixed"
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
  <div
  className="d-xxl-none position-fixed top-0 start-0 h-100"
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

          

      <div style={{display:'flex' , flexDirection:'column' , height:'100%' , width:'100%'   ,   overflowY: 'auto'   }}>
<CustomNavbar/>
    <div style={{height:'100%' , width:'100%' , backgroundColor:'#E8F2FF'  , paddingBottom:'40px' }} className='responsive-padding' >
        <div className='t1' style={{  width:'100%' , backgroundColor:'white' , borderRadius:'40px' , height:'337px' , display:'flex' , flexDirection:'column' , paddingTop:'45px' , paddingLeft:'40px', paddingRight:'40px' }} >
            <div style={{width:'100%' , height:'clamp(1.5625rem, 1.375rem + 0.9375vw, 2.5rem)' , display:'flex' , justifyContent:'space-between'  }} >
                <span style={{fontSize:'clamp(0.875rem, 0.7212rem + 0.7692vw, 1.5rem)' , color:'#383F7A' }} >Client's Profile</span>
                <button type="button" className="btn  d-flex align-items-center gap-2   rounded-pill"  style={{height:'100%' , backgroundColor:'#D6E7FF' , width:'clamp(5rem, 4.35rem + 3.25vw, 8.25rem)'}}>
  {/* Edit icon */}
  <img
    src='/edit.png'
  />


  <span style={{fontSize:'clamp(0.525rem, 0.575rem + 0.25vw, 0.875rem)' , color:'#383F7A' }} >Edit Profile</span>
</button>

            </div>
            <div style={{width:"100%", height:'1px' , backgroundColor:'#D6E7FF' , marginTop:'24px'  }} >

            </div>

            <div style={{ fontSize: 'clamp(0.925rem, 0.575rem + 0.25vw, 0.875rem)' , }}>
  <div className="row p-0 m-0 g-1  g-md-4">
    <div className="col-6 col-md-3 data-col p-0">
      <div className="label">Full Name</div>
      <a href="#" className="value d-block"   >Marguerite J. Jaqueline</a>
    </div>

    <div className="col-6 col-md-3 text-end text-md-start data-col p-0">
      <div className="label ">Suffix</div>
      <a href="#" className="value d-block ">Maggie</a>
    </div>

    <div className="col-6 col-md-3 data-col p-0 d-flex flex-column align-items-start align-items-md-center">
      <div className="label" style={{ width: '200px' }}>Email Address</div>
      <a href="mailto:Marguerite45@gmail.com" className="value d-block" style={{ width: '200px' }}>Marguerite45@gmail.com</a>
    </div>

    <div className="col-6 text-end text-md-start col-md-3 data-col p-0 d-flex flex-column align-items-end align-items-md-end">
      <div className="label " style={{ width: '158px' }}>Phone</div>
      <a href="tel:+12143553001" className="value d-block " style={{ width: '158px' }}>+1 214 355 3001</a>
    </div>

    <div className="col-6 col-md-3 data-col p-0">
      <div className="label">Date of Birth</div>
      <a href="#" className="value d-block">24-06-1995</a>
    </div>

    <div className="col-6 text-end text-md-start col-md-3 data-col p-0">
      <div className="label ">Tax Filing Status</div>
      <a href="#" className="value d-block  ">Self-Directed IRA</a>
    </div>

    <div className="col-6 col-md-3 data-col p-0 d-flex flex-column align-items-start align-items-md-center">
      <div className="label" style={{ width: '200px' }}>Type of IRA</div>
      <a href="#" className="value d-block" style={{ width: '200px' }}>Traditional IRA</a>
    </div>

    <div className="col-6 text-end text-md-start col-md-3 data-col p-0 d-flex flex-column align-items-end align-items-md-end">
      <div className="label " style={{ width: '158px' }}>IRA Custodian</div>
      <a href="#" style={{ width: '158px' }} className="value  d-block">RBC Wealth Management</a>
    </div>

    <div className="col-6 col-md-3 data-col p-0">
      <div className="label">State of Residence</div>
      <a href="#" className="value d-block">New Jersey</a>
    </div>

    <div className="col-6 text-end text-md-start col-md-3 data-col p-0">
      <div className="label ">Added Date</div>
      <a href="#" className="value  d-block">12-04-25</a>
    </div>

    <div className="col-6 col-md-3 data-col p-0 d-flex flex-column align-items-start align-items-md-center">
      <div className="label" style={{ width: '200px' }}>Total Tax</div>
      <a href="#" className="value d-block" style={{ width: '200px' }}>12-04-25</a>
    </div>
  </div>
</div>



        </div>








         <div className='t1' style={{ marginTop:'20px' , width:'100%' , backgroundColor:'white' , borderRadius:'40px' , height:'321px' , display:'flex' , flexDirection:'column' , paddingTop:'45px'  , paddingLeft:'40px', paddingRight:'40px' }} >
            <div style={{width:'100%' , height:'clamp(1.5625rem, 1.375rem + 0.9375vw, 2.5rem)' , display:'flex' , justifyContent:'space-between'  }} >
                <span style={{fontSize:'clamp(0.875rem, 0.7212rem + 0.7692vw, 1.5rem)' , color:'#383F7A' }} >Client’s Advisor</span>
                {/* <button type="button" className="btn btn-outline-primary d-flex align-items-center gap-2   rounded-pill"  style={{height:'100%' , width:'clamp(5rem, 4.35rem + 3.25vw, 8.25rem)'}}>
  <img
    src='/edit.png'
  />


  <span style={{fontSize:'clamp(0.625rem, 0.575rem + 0.25vw, 0.875rem)'}} >Edit Profile</span>
</button> */}

            </div>
            <div style={{width:"100%", height:'1px' , backgroundColor:'#D6E7FF' , marginTop:'24px'  }} >

            </div>

            <div style={{ fontSize: 'clamp(0.625rem, 0.575rem + 0.25vw, 0.875rem)' }}>
  <div className="row p-0 m-0 g-1  g-md-4">
    <div className="col-6 col-md-3 data-col p-0">
      <div className="label">Full Name</div>
      <a href="#" className="value d-block">Marguerite J. Jaqueline</a>
    </div>

    <div className="col-6 col-md-3 text-end text-md-start data-col p-0">
      <div className="label ">Suffix</div>
      <a href="#" className="value d-block ">Maggie</a>
    </div>

    <div className="col-6 col-md-3 data-col p-0 d-flex flex-column align-items-start ">
      <div className="label" style={{ width: '200px' }}>Email Address</div>
      <a href="mailto:Marguerite45@gmail.com" className="value d-block" style={{ width: '200px' }}>Marguerite45@gmail.com</a>
    </div>

    <div className="col-6 text-end text-md-start col-md-3 data-col p-0 d-flex flex-column align-items-end align-items-md-end">
      <div className="label " style={{ width: '158px' }}>Phone</div>
      <a href="tel:+12143553001" className="value d-block " style={{ width: '158px' }}>+1 214 355 3001</a>
    </div>

    <div className="col-6 col-md-3 data-col p-0">
      <div className="label">Date of Birth</div>
      <a href="#" className="value d-block">24-06-1995</a>
    </div>

    <div className="col-6 text-end text-md-start col-md-3 data-col p-0">
      <div className="label ">Tax Filing Status</div>
      <a href="#" className="value d-block  ">Self-Directed IRA</a>
    </div>

    <div className="col-6 col-md-6 data-col p-0  d-flex  flex-column "   >
      <div className="label" style={{ width: 'clamp(6.25rem, -3.3344rem + 47.9218vw, 30.75rem)'  }}>Discloser Disclaimer</div>
       <div className="label" style={{ width: 'clamp(6.25rem, -3.3344rem + 47.9218vw, 30.75rem)' , textWrap:'nowrap' , marginTop:'3px' }}>CONFIDENTIAL - DO NOT DISSEMINATE</div>
      <a href="#" className="value d-block" style={{ width: 'clamp(15.25rem, -3.3344rem + 47.9218vw, 30.75rem)' , fontSize:'clamp(0.4rem, 0.3655rem + 0.5405vw, 0.75rem)' }}>This contains confidential information and is shared only with the understanding that you will not share its contents or 
        ideas with third parties without the express written consent of the plan author.</a>
    </div>

    
  </div>
</div>



        </div>




    <div className='custom-height-div' style={{        marginTop:'40px' , paddingBottom:'45px' , backgroundColor:'white'  , width:'100%' , borderRadius:'28px' , display:'flex' , flexDirection:'column' , paddingTop:'45px' , paddingLeft:'40px', paddingRight:'40px',      }} >

        <span style={{fontSize:'clamp(0.875rem, 0.7212rem + 0.7692vw, 1.5rem)' , color:'#383F7A' }} >Donations </span>

        <div style={{width:"100%", height:'1px' , backgroundColor:'red' , marginTop:'24px'  }} >

            </div>





         <div className='silver-box ' style={{  marginTop:'24px', width:'100%', background:'#ECF7FF' , borderRadius:'50px'   }} >

        <div className=" h-100">
    <div className="row h-100">
      {/* First Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center gap-2  gap-md-3  "  >
                <img src="/Button.png" alt="" style={{height:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' , width:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' }} />
                <span className='custom-wrap-span' style={{fontSize:'clamp(0.75rem, 0.4423rem + 1.5385vw, 1.5rem)' , textWrap:'nowrap' ,  }}  >Feeding America</span>
                <span style={{ color:'#7795BE'  , fontSize:'clamp(0.6875rem, 0.5404rem + 0.7353vw, 1rem)'}} >6749 Franey Cove, East Octaviahaven 55074-1844</span>

      </div>

      {/* Second Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center justify-content-end gap-1 gap-xl-3">
        
      <span style={{fontSize:'clamp(0.625rem, 0.4871rem + 0.6897vw, 0.875rem)'}} >$4045.00</span>
      {/* <img src="/button1.png" alt=""  style={{height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }} /> */}
            <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>
            {/* <img src="/Button2.png" style={{width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' }} alt="" /> */}
                        <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>

      </div>
    </div>
  </div>

    </div>




    <div className='silver-box ' style={{  marginTop:'24px', width:'100%', background:'#ECF7FF' , borderRadius:'50px'   }} >

        <div className=" h-100">
    <div className="row h-100">
      {/* First Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center gap-2  gap-md-3  "  >
                <img src="/Button.png" alt="" style={{height:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' , width:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' }} />
                <span className='custom-wrap-span' style={{fontSize:'clamp(0.75rem, 0.4423rem + 1.5385vw, 1.5rem)' , textWrap:'nowrap' ,  }}  >Feeding America</span>
                <span style={{ color:'#7795BE', fontSize:'clamp(0.6875rem, 0.5404rem + 0.7353vw, 1rem)'}} >6749 Franey Cove, East Octaviahaven 55074-1844</span>

      </div>

      {/* Second Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center justify-content-end gap-1 gap-xl-3">
        
      <span style={{fontSize:'clamp(0.625rem, 0.4871rem + 0.6897vw, 0.875rem)'}} >$4045.00</span>
      {/* <img src="/button1.png" alt=""  style={{height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }} /> */}
            <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>
            {/* <img src="/Button2.png" style={{width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' }} alt="" /> */}
                        {/* <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button> */}

      </div>
    </div>
  </div>

    </div>




<div className='silver-box ' style={{  marginTop:'24px', width:'100%', background:'#ECF7FF' , borderRadius:'50px'   }} >

        <div className=" h-100">
    <div className="row h-100">
      {/* First Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center gap-2  gap-md-3  "  >
                <img src="/Button.png" alt="" style={{height:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' , width:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' }} />
                <span className='custom-wrap-span' style={{fontSize:'clamp(0.75rem, 0.4423rem + 1.5385vw, 1.5rem)' , textWrap:'nowrap' ,  }}  >Feeding America</span>
                <span style={{ color:'#7795BE', fontSize:'clamp(0.6875rem, 0.5404rem + 0.7353vw, 1rem)'}} >6749 Franey Cove, East Octaviahaven 55074-1844</span>

      </div>

      {/* Second Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center justify-content-end gap-1 gap-xl-3">
        
      <span style={{fontSize:'clamp(0.625rem, 0.4871rem + 0.6897vw, 0.875rem)'}} >$4045.00</span>
      {/* <img src="/button1.png" alt=""  style={{height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }} /> */}
            {/* <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button> */}
            {/* <img src="/Button2.png" style={{width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' }} alt="" /> */}
                        {/* <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button> */}

      </div>
    </div>
  </div>

    </div>


       <div className='silver-box ' style={{  marginTop:'24px', width:'100%', background:'#ECF7FF' , borderRadius:'50px'   }} >

        <div className=" h-100">
    <div className="row h-100">
      {/* First Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center gap-2  gap-md-3  "  >
                <img src="/Button.png" alt="" style={{height:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' , width:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' }} />
                <span className='custom-wrap-span' style={{fontSize:'clamp(0.75rem, 0.4423rem + 1.5385vw, 1.5rem)' , textWrap:'nowrap' ,  }}  >Feeding America</span>
                <span style={{ color:'#7795BE',  fontSize:'clamp(0.6875rem, 0.5404rem + 0.7353vw, 1rem)'}} >6749 Franey Cove, East Octaviahaven 55074-1844</span>

      </div>

      {/* Second Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center justify-content-end gap-1 gap-xl-3">
        
      <span style={{fontSize:'clamp(0.625rem, 0.4871rem + 0.6897vw, 0.875rem)'}} >$4045.00</span>
      {/* <img src="/button1.png" alt=""  style={{height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }} /> */}
            <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>
            {/* <img src="/Button2.png" style={{width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' }} alt="" /> */}
                        <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>

      </div>
    </div>
  </div>

    </div>


        <div className='silver-box ' style={{  marginTop:'24px', width:'100%', background:'#ECF7FF' , borderRadius:'50px'   }} >

        <div className=" h-100">
    <div className="row h-100">
      {/* First Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center gap-2  gap-md-3  "  >
                <img src="/Button.png" alt="" style={{height:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' , width:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' }} />
                <span className='custom-wrap-span' style={{fontSize:'clamp(0.75rem, 0.4423rem + 1.5385vw, 1.5rem)' , textWrap:'nowrap' ,  }}  >Feeding America</span>
                <span style={{ color:'#7795BE', fontSize:'clamp(0.6875rem, 0.5404rem + 0.7353vw, 1rem)'}} >6749 Franey Cove, East Octaviahaven 55074-1844</span>

      </div>

      {/* Second Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center justify-content-end gap-1 gap-xl-3">
        
      <span style={{fontSize:'clamp(0.625rem, 0.4871rem + 0.6897vw, 0.875rem)'}} >$4045.00</span>
      {/* <img src="/button1.png" alt=""  style={{height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }} /> */}
            <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>
            {/* <img src="/Button2.png" style={{width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' }} alt="" /> */}
                        <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>

      </div>
    </div>
  </div>

    </div>



     <div className='silver-box ' style={{  marginTop:'24px', width:'100%', background:'#ECF7FF' , borderRadius:'50px'   }} >

        <div className=" h-100">
    <div className="row h-100">
      {/* First Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center gap-2  gap-md-3  "  >
                <img src="/Button.png" alt="" style={{height:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' , width:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' }} />
                <span className='custom-wrap-span' style={{fontSize:'clamp(0.75rem, 0.4423rem + 1.5385vw, 1.5rem)' , textWrap:'nowrap' ,  }}  >Feeding America</span>
                <span style={{ color:'#7795BE', fontSize:'clamp(0.6875rem, 0.5404rem + 0.7353vw, 1rem)'}} >6749 Franey Cove, East Octaviahaven 55074-1844</span>

      </div>

      {/* Second Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center justify-content-end gap-1 gap-xl-3">
        
      <span style={{fontSize:'clamp(0.625rem, 0.4871rem + 0.6897vw, 0.875rem)'}} >$4045.00</span>
      {/* <img src="/button1.png" alt=""  style={{height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }} /> */}
            <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>
            {/* <img src="/Button2.png" style={{width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' }} alt="" /> */}
                        <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>

      </div>
    </div>
  </div>

    </div>


<div className='silver-box ' style={{  marginTop:'24px', width:'100%', background:'#ECF7FF' , borderRadius:'50px'   }} >

        <div className=" h-100">
    <div className="row h-100">
      {/* First Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center gap-2  gap-md-3  "  >
                <img src="/Button.png" alt="" style={{height:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' , width:'clamp(1.875rem, -0.125rem + 10vw, 3rem)' }} />
                <span className='custom-wrap-span' style={{fontSize:'clamp(0.75rem, 0.4423rem + 1.5385vw, 1.5rem)' , textWrap:'nowrap' ,  }}  >Feeding America</span>
                <span style={{ color:'#7795BE', fontSize:'clamp(0.6875rem, 0.5404rem + 0.7353vw, 1rem)'}} >6749 Franey Cove, East Octaviahaven 55074-1844</span>

      </div>

      {/* Second Column */}
      <div className="col-12 col-xl-6 d-flex align-items-center justify-content-end gap-1 gap-xl-3">
        
      <span style={{fontSize:'clamp(0.625rem, 0.4871rem + 0.6897vw, 0.875rem)'}} >$4045.00</span>
      {/* <img src="/button1.png" alt=""  style={{height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }} /> */}
            <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>
            {/* <img src="/Button2.png" style={{width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' }} alt="" /> */}
                        <button style={{  fontSize:'clamp(0.5rem, 0.3235rem + 0.8824vw, 0.875rem)'  ,  borderRadius:'28px' , borderStyle:'none' , backgroundColor:'#D6E7FF' , height:'clamp(1.875rem, 1.2198rem + 3.2759vw, 3.0625rem)' , width:'clamp(3.75rem, 1.2401rem + 11.4737vw, 10.5625rem)' }}  >&#x2193; Impact Report</button>

      </div>
    </div>
  </div>

    </div>





    </div>










    
        










    </div>


</div>



    </div>
  )
}
