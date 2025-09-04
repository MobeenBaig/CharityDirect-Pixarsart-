import React from 'react'
import Sidebar from '../Components/Sidebar'
import SidebarContent from '../Components/SidebarContent';
import bgImage from "../assets/bg2.png";
import CustomNavbar from '../Components/CustomNavbar';


export default function Grid() {
    const [sidebarVisible, setSidebarVisible] = React.useState(false);
      const toggleSidebar = () => setSidebarVisible(!sidebarVisible);
  return (
    <div style={{height:'100vh' , width:'100%' , backgroundColor:'green' , display:'flex'  }} >


    <div className="d-none d-xl-block">
      <Sidebar/>
      {/* <SidebarContent/> */}
      </div>

        <button
        className="btn btn-primary d-xl-none position-fixed"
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
  className="d-xl-none position-fixed top-0 start-0 h-100"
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


      {/* Main Content Area */}
      


      <div  style={{height:'100%' , width:'100%' , backgroundColor:'pink' , display:'flex' , flexDirection:'column'  }} >
      <CustomNavbar/>
      <div style={{height:'100%' , width:'100%' , backgroundColor:'yellowgreen' , display:'flex' , flexDirection:'column',
        padding:'40px'
       }}>

        <div style={{height:'337px' , width:'100%' , backgroundColor:'white' , borderRadius:'28px' , padding:'40px' , display:'flex' , flexDirection:'column' }} >

            <div style={{height:'32px' , width:'100%' , backgroundColor:'orange' , display:'flex' , justifyContent:'space-between' , alignItems:'center'  }} >

                <span style={{fontWeight: 400,
  fontStyle: 'normal',
  fontSize: '24px',
  lineHeight: '120%',
  letterSpacing: '0%',}} >Client's Profile</span>
<button type="button" className="btn btn-outline-primary d-flex align-items-center gap-2   rounded-pill"  style={{height:'100%' , width:'clamp(5rem, 4.35rem + 3.25vw, 8.25rem)'}}>
  {/* Edit icon */}
  <img
    src='/edit.png'
  />


  <span style={{fontSize:'clamp(0.525rem, 0.575rem + 0.25vw, 0.875rem)'}} >Edit Profile</span>
</button>

            </div>

             <div style={{width:"100%", height:'1px' , backgroundColor:'red' , marginTop:'18px' , marginBottom:'18px'   }} ></div>


            <div style={{height:'188px' , width:'100%' , backgroundColor:'skyblue' , display:'flex' , flexDirection:'column' , gap:'35px' 
                ,fontSize: 'clamp(0.925rem, 0.575rem + 0.25vw, 0.875rem)'
             }} >




             <div class="row  "  > 
                <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                </div>




                <div class="row  "  > 
                <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                </div>




                <div class="row  "  > 
                <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                 <div class="col-md-3 m-0 "style={{height:'36px'}}>
                    <p class='m-0' >Full Name</p>
                    <p class='m-0'>Marguerite J. Jaqueline</p>
                </div>
                </div>


            







            </div>


      </div>
      </div>
      
      </div>





    </div>
  )
}
