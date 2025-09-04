import MobileSidebar from "../Components/MobileSidebar";
import React from "react";
import Sidebar from "../Components/Sidebar";
import "./FA.css";
import SidebarContent from "../Components/SidebarContent";
import "bootstrap/dist/css/bootstrap.min.css";
import bgImage from "../assets/bg2.png";
import logo from "../assets/logo.png";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import a1 from "../assets/a1.png";
import "./Dashboard.css";
import CustomNavbar from "../Components/CustomNavbar";
import { Button, Table } from "react-bootstrap";
import { FaPlus, FaSearch, FaFilter  } from "react-icons/fa";
import {  Container, Row, Col } from "react-bootstrap";



const FinancialAdvisors = () => {
    const [sidebarVisible, setSidebarVisible] = React.useState(false);
      const toggleSidebar = () => setSidebarVisible(!sidebarVisible);






      const data = [
    {
      name: "Marguerite Nicolas",
      email: "Marguerite45@gmail.com",
      donations: "$5,904.12",
      clients: "58",
      joiningDate: "11-02-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Terry Upton",
      email: "Terry.Upton@gmail.com",
      donations: "$65,195.66",
      clients: "04",
      joiningDate: "11-02-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Marlene Kvalis",
      email: "Marlene20@yahoo.com",
      donations: "$852.45",
      clients: "37",
      joiningDate: "04-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Zachary McLaughlin",
      email: "Zachary.McLaughlin",
      donations: "$8,226.98",
      clients: "Nill",
      joiningDate: "14-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Lisa Effertz",
      email: "Lisa.Effertz78@gmail.com",
      donations: "$32,646.74",
      clients: "24",
      joiningDate: "17-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Garrett Nicolas",
      email: "Garret909@gmail.com",
      donations: "$32,646.74",
      clients: "24",
      joiningDate: "17-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Lana Kerkule",
      email: "Lana_Kerkule@hotmail.com",
      donations: "$32,646.74",
      clients: "24",
      joiningDate: "17-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Blake Yost",
      email: "Blake_Yost@hotmail.com",
      donations: "$32,646.74",
      clients: "Nill",
      joiningDate: "22-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Blake Yost",
      email: "Blake_Yost@hotmail.com",
      donations: "$32,646.74",
      clients: "Nill",
      joiningDate: "22-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Blake Yost",
      email: "Blake_Yost@hotmail.com",
      donations: "$32,646.74",
      clients: "Nill",
      joiningDate: "22-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Blake Yost",
      email: "Blake_Yost@hotmail.com",
      donations: "$32,646.74",
      clients: "Nill",
      joiningDate: "22-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Blake Yost",
      email: "Blake_Yost@hotmail.com",
      donations: "$32,646.74",
      clients: "Nill",
      joiningDate: "22-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Marguerite Nicolas",
      email: "Marguerite45@gmail.com",
      donations: "$5,904.12",
      clients: "58",
      joiningDate: "11-02-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Terry Upton",
      email: "Terry.Upton@gmail.com",
      donations: "$65,195.66",
      clients: "04",
      joiningDate: "11-02-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Marlene Kvalis",
      email: "Marlene20@yahoo.com",
      donations: "$852.45",
      clients: "37",
      joiningDate: "04-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Zachary McLaughlin",
      email: "Zachary.McLaughlin",
      donations: "$8,226.98",
      clients: "Nill",
      joiningDate: "14-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Lisa Effertz",
      email: "Lisa.Effertz78@gmail.com",
      donations: "$32,646.74",
      clients: "24",
      joiningDate: "17-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Garrett Nicolas",
      email: "Garret909@gmail.com",
      donations: "$32,646.74",
      clients: "24",
      joiningDate: "17-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Lana Kerkule",
      email: "Lana_Kerkule@hotmail.com",
      donations: "$32,646.74",
      clients: "24",
      joiningDate: "17-03-25",
      lastLogin: "12:40 | 11-02-25",
    },
    {
      name: "Blake Yost",
      email: "Blake_Yost@hotmail.com",
      donations: "$32,646.74",
      clients: "Nill",
      joiningDate: "22-03-25",
      lastLogin: "12:40 | 11-02-25",
    },

]












    return(
        <div style={{ display: "flex", height: "100vh", width: "100%", backgroundColor: "#E8F2FF",   }}>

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








<div style={{ display: 'flex', flexDirection: 'column', width: '100%'  , padding:'0 24px' , paddingBottom:'24px' , overflow:'hidden' }}>
  <CustomNavbar />
<div
  style={{
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '40px',
    backgroundColor: 'white',
    width: '100%',
    height: '100%',
    // optional
    // height: '100%',
    minHeight: '400px', // optional
    //  margin: "0 24px",
     
  }}
>
  {/* Heading & Buttons */}
  <Container fluid className="py-4 px-5">
      <Row className="align-items-center  " style={{textAlign:'center' , }}  >
        
        {/* Title */}
        <Col xs={12} md="auto" className="mb-3 mb-md-0" style={{padding:'0' , paddingLeft:'10px' }} >
          <h5 className="mb-0 fw-semibold text-dark">Financial Advisors</h5>
        </Col>

        {/* Spacer for responsiveness */}
        <Col></Col>

        {/* Buttons */}
        <Col xs="auto" className="d-flex gap-2 " style={{padding:'0'}} >

          {/* Large screen full button */}
          <Button
            variant="primary"
            className="d-none d-md-flex align-items-center "
            style={{ backgroundColor: "#D6E7FF", color: "#003276", borderRadius: "28px", fontSize:'14px' }}
          >
            <FaPlus className="me-2" /> Add New Financial Advisor
          </Button>

          {/* Small screen '+' button */}
          <Button
            className="d-flex d-md-none justify-content-center align-items-center p-0"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "28px",
              backgroundColor: "#D6E7FF",
              color: "#003276",
              border: "none",
            }}
          >
            +
          </Button>

          {/* Search */}
          <Button
            variant="light"
            style={{
              borderRadius: "28px",
              backgroundColor: "#D6E7FF",
              color: "#003276",
              width: "48px",
              height: "48px",
            }}
          >
            <FaSearch />
          </Button>

          {/* Filter */}
          <Button 
            variant="light"
            style={{
              borderRadius: "28px",
              backgroundColor: "#D6E7FF",
              color: "#003276",
              width: "48px",
              height: "48px",
              // marginRight:'60px'
            }}
          >
            <FaFilter />
          </Button>

        </Col>
      </Row>
    </Container>

  {/* Table */}
  <div
  className="custom-scroll"
  style={{
    width: "100%",
    display: "flex",
    justifyContent: "center",
    paddingBottom: "40px",
    height: "100%",
    // overflowY:'hidden',
        // minWidth: "1552px",
        // overflowY:'scroll',
    // overflowX:'hidden',
    textWrap:'nowrap',
         overflowY:'scroll'

   
  }}
>
  <div
    style={{
      width: "100%",
      maxWidth: "calc(100% - 80px)", // leaves padding on sides, optional
      height: "673px",
      fontFamily: "'Open Sans', sans-serif"
      
    }}
  >
      <Table hover responsive className="table-no-lines" style={{ width: "100%" }}>
  <thead>
    <tr>
      <th style={{ width: "149px", verticalAlign: "middle", color: '#4D98FF', borderTop: '1px solid #ccc' }}>Full Name</th>
      <th style={{ width: "233px", verticalAlign: "middle", color: '#4D98FF', borderTop: '1px solid #ccc' }}>Email</th>
      <th style={{ width: "83px", verticalAlign: "middle", color: '#4D98FF', borderTop: '1px solid #ccc' }}>Donations</th>
      <th style={{ width: "99px", verticalAlign: "middle" , color: '#4D98FF', borderTop: '1px solid #ccc' }}>Total Clients</th>
      <th style={{ width: "102px", verticalAlign: "middle", color: '#4D98FF', borderTop: '1px solid #ccc' }}>Joining Date</th>
      <th style={{ width: "124px", verticalAlign: "middle", color: '#4D98FF', borderTop: '1px solid #ccc' }}>Last Login</th>
      <th style={{ width: "99px", verticalAlign: "middle", color: '#4D98FF', borderTop: '1px solid #ccc' }}>Actions</th>
    </tr>
  </thead>
  <tbody>
    {data.map((advisor, idx) => (
      <tr key={idx}>
        <td>{advisor.name}</td>
        <td>{advisor.email}</td>
        <td>{advisor.donations}</td>
        <td style={{textAlign:'center'}} >{advisor.clients}</td>
        <td>{advisor.joiningDate}</td>
        <td>{advisor.lastLogin}</td>
        <td>
          <Button size="sm" style={{borderRadius:'40px', backgroundColor:'#ECF7FF' , color:'#014FB9' , fontWeight:'600' , borderStyle:'none' }} >View Profile</Button>
        </td>
      </tr>
    ))}
  </tbody>
</Table>

    </div>
  </div>
</div>
</div>

</div>


    )
};

export default FinancialAdvisors;
    
