import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import bgImage from "../assets/bg2.png";
import logo from "../assets/logo.png";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import a1 from "../assets/a1.png";
import "./Dashboard.css";
import NewFinancialAdvisorButton from "../Components/Button1";
import SidebarContent from "../Components/SidebarContent";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import Sidebar from "../Components/Sidebar";
import CustomNavbar from "../Components/CustomNavbar";
import MobileSidebar from "../Components/MobileSidebar";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const Dashboard = () => {
  const [sidebarVisible, setSidebarVisible] = React.useState(false);
  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);


  const clients = [
    {
      fullName: "Marguerite Nicolas",
      email: "Marguerite45@gmail.com",
      IncTaxRate: "44%",
      TotalTax: "$5,904,12",
      DateAdded: "11-02-25",
      QcdReport: "Generated",
      DonationCheck: "Uploaded"
    },
    {
      fullName: "Marguerite Nicolas",
      email: "Marguerite45@gmail.com",
      IncTaxRate: "44%",
      TotalTax: "$5,904,12",
      DateAdded: "11-02-25",
      QcdReport: "Generated",
      DonationCheck: "Uploaded"
    },
    {
      fullName: "Marguerite Nicolas",
      email: "Marguerite45@gmail.com",
      IncTaxRate: "44%",
      TotalTax: "$5,904,12",
      DateAdded: "11-02-25",
      QcdReport: "Generated",
      DonationCheck: "Uploaded"
    },
    {
      fullName: "Marguerite Nicolas",
      email: "Marguerite45@gmail.com",
      IncTaxRate: "44%",
      TotalTax: "$5,904,12",
      DateAdded: "11-02-25",
      QcdReport: "Generated",
      DonationCheck: "Uploaded"
    },
    {
      fullName: "Marguerite Nicolas",
      email: "Marguerite45@gmail.com",
      IncTaxRate: "44%",
      TotalTax: "$5,904,12",
      DateAdded: "11-02-25",
      QcdReport: "Generated",
      DonationCheck: "Uploaded"
    },
    
  ];








  const advisors = [
    {
      fullName: "Marguerite Nicolas",
      email: "Marguerite45@gmail.com",
      donations: "$5,904,12",
      clients: "58",
      joiningDate: "11-02-25",
      status: "High",
    },
    {
      fullName: "Terry Upton",
      email: "Terry.Upton@gmail.com",
      donations: "$65,735.69",
      clients: "04",
      joiningDate: "22-02-25",
      status: "Medium",
    },
    {
      fullName: "Marlene Kuvalls",
      email: "Marlene20@yahoo.com",
      donations: "$852.45",
      clients: "37",
      joiningDate: "04-03-25",
      status: "High",
    },
    {
      fullName: "Zachary McLaughlin",
      email: "Zachary McLaughlin",
      donations: "$8,226.98",
      clients: "Nill",
      joiningDate: "14-03-25",
      status: "Weak",
    },
    {
      fullName: "Laverne Jasmin",
      email: "Laverne19@gmail.com",
      donations: "$32,646.74",
      clients: "24",
      joiningDate: "17-03-25",
      status: "High",
    },
    {
      fullName: "Laverne O'Kon",
      email: "Laverne_1@yahoo.com",
      donations: "$32,646.74",
      clients: "Nill",
      joiningDate: "22-03-25",
      status: "Weak",
    },
  ];

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case "high":
        return { color: "#34C38F", fontWeight: "bold" };
      case "medium":
        return { color: "#F1B44C", fontWeight: "bold" };
      case "weak":
        return { color: "#F46A6A", fontWeight: "bold" };
      default:
        return {};
    }
  };

  const donationChartData = {
    labels: ["", "", "", "", "", "", "", ""],
    datasets: [
      {
        data: [80, 100, 40, 90, 100, 80, 90, 50],
        backgroundColor: [
          "#D6E7FF",
          "#D6E7FF",
          "#D6E7FF",
          "#D6E7FF",
          "#4D98FF",
          "#D6E7FF",
          "#D6E7FF",
          "#D6E7FF",
        ],
        borderColor: "transparent",
        borderRadius: 6,
        barThickness: 12,
        maxBarThickness: 12,
        borderWidth: 2,
      },
    ],
  };

  const donationChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { display: false, beginAtZero: true, max: 100, grid: { display: false } },
      x: { display: false, grid: { display: false } },
    },
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    layout: {
      padding: { top: 10, bottom: 10 },
    },
  };

  const donationBoxes = [
    {
      title: "Total Donations",
      amount: "$52,440",
      week: "26",
      month: "120",
    },
    {
      title: "Total Advisors",
      amount: "244",
      week: "26",
      month: "120",
    },
    {
      title: "Total Clients",
      amount: "1520",
      week: "26",
      month: "120",
    },
    {
      title: "Total Calculations",
      amount: "42540",
      week: "26",
      month: "120",
    },
    {
      title: "Received Checks",
      amount: "154",
     week: "26",
      month: "120",
    },
    {
      title: "Charity Partners",
      amount: "2461",
      week: "26",
      month: "120",
    },
  ];

  // Sidebar content reused
  // const SidebarContent = () => (
  //   <>
  //     <img src={logo} alt="" style={{ marginLeft: "24px", marginTop: "24px" }} />
  //     <div
  //       style={{
  //         width: "271px",
  //         height: "446px",
  //         color: "white",
  //         display: "flex",
  //         flexDirection: "column",
  //         marginLeft: "24px",
  //         marginTop: "clamp(1.5rem, -0.109rem + 3.0075vw, 3.5rem)",
  //       }}
  //     >
  //       {[
  //         "Dashboard",
  //         "Financial Advisors",
  //         "Clients",
  //         "Charity Partners",
  //         "Donation Check",
  //         "Users",
  //         "Roles",
  //       ].map((menuItem, idx) => (
  //         <div key={idx} id="menu" style={{
  //           height: "56px", width: "clamp(12.5rem, 11.9625rem + 2.6875vw, 15.1875rem)", borderRadius: "40px",
  //           display: "flex", alignItems: "center",
  //         }}>
  //           <p style={{
  //             marginLeft: "24px", fontSize: "16px", marginTop: 0, marginBottom: 0,
  //           }}>{menuItem}</p>
  //         </div>
  //       ))}
  //     </div>

  //     <div style={{
  //       width: "236px", height: "107px", color: "white", display: "flex",
  //       flexDirection: "column", marginTop: "clamp(0rem, -9.5926rem + 14.1917vw, 14.4375rem)",
  //       marginLeft: "24px",
  //     }}>
  //       <div style={{ width: "141px", fontSize: "14px", height: "59px" }}>
  //         <p style={{ height: "9px", margin: 0, lineHeight: "100%", textDecoration: "underline" }}>Contact Support</p>
  //         <p style={{ height: "9px", marginTop: "16px", lineHeight: "100%", textDecoration: "underline" }}>Privacy Policy</p>
  //         <p style={{ height: "9px", marginTop: "16px", fontSize: "12px", lineHeight: "100%", textDecoration: "underline" }}>Terms and Conditions</p>
  //       </div>
  //       <div style={{ width: "236px", height: "8px", marginTop: "40px" }}>
  //         <p style={{ fontSize: "12px", lineHeight: "100%" }}>© 2025 charitydirect LLC. All rights reserved.</p>
  //       </div>
  //     </div>
  //   </>
  // );

  return (
    <div style={{ display: "flex", height: "100vh", width: "100%", backgroundColor: "#E8F2FF", overflow: "hidden" }}>
      {/* Toggle Button (below 1200px) */}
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

      {/* Sidebar fixed on large screens */}
      {/* <div className="d-none d-lg-block" style={{
        width: 320,
        height: "100vh",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        borderRight: "1px solid #ccc",
      }}>
        <SidebarContent />
      </div> */}
      <div className="d-none d-lg-block">
      <Sidebar/>
      {/* <SidebarContent/> */}
      </div>

      {/* Sidebar overlay on small screens */}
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


      {/* Main Content Area */}
      <div className="custom-scroll" style={{
        flexGrow: 1,
        height: "100vh",
        backgroundColor: "#E8F2FF",
        overflowY: "auto",
        padding: "0rem 2rem",
        display: "flex",
        flexDirection: "column"
      }}>
        {/* === Navbar === */}
        {/* <nav className="navbar px-4 py-3" style={{ backgroundColor: "#E8F2FF", height: "96px" }}>
          
          <div className="ms-auto d-flex align-items-center gap-3">
            <img id="img1" src={logo1} alt="Logo1" height="40" />
            <img id="img2" src={logo2} alt="Logo2" height="40" />
            <img id="img3" src={logo3} alt="Logo3" height="40" />
          </div>
        </nav> */}
        <CustomNavbar/>

        {/* === 6 Donation Boxes === */}
        <div className="row g-4 mb-4">
  {donationBoxes.map((box, index) => (
    <div key={index} className="col-6 col-sm-6 col-xl-4" style={{ height: "213px" }}  >
      <div
        className="donation-box-container"
        style={{
          height: "213px",
          backgroundColor: "white",
          borderRadius: "40px",
          padding: "24px",
          display: "flex",
        }}
      >
        <div
          className="donation-box-left"
          style={{ width: "50%", paddingRight: "16px" }}
        >
          <h5
            style={{
              whiteSpace: "nowrap",
              fontSize: "clamp(0.8rem, 0.3722rem + 0.9398vw, 1.5rem)",
              marginBottom: "16px",
              lineHeight: "100%",
            }}
          >
            {box.title}
          </h5>
          <h2
            style={{
              fontSize: "clamp(1.25rem, 0.2444rem + 1.8797vw, 2.5rem)",
              marginBottom: "24px",
              lineHeight: "100%",
              color: "#4D98FF",
            }}
          >
            {box.amount}
          </h2>
          <p
            style={{
              whiteSpace: "nowrap",
              fontSize: "clamp(0.7rem, 0.425rem + 0.375vw, 0.875rem)",
              marginBottom: "4px",
              lineHeight: "100%",
            }}
          >
            Past week:{" "}
            <span style={{ color: "#4D98FF", whiteSpace: "nowrap" }}>
              {box.week}
            </span>
          </p>
          <p
            style={{
              whiteSpace: "nowrap",
              fontSize: "clamp(0.7rem, 0.425rem + 0.375vw, 0.875rem)",
              lineHeight: "100%",
            }}
          >
            This month:{" "}
            <span style={{ color: "#4D98FF", whiteSpace: "nowrap" }}>
              {box.month}
            </span>
          </p>
        </div>
        <div
          className="donation-box-right"
          style={{ width: "50%", display: "flex", alignItems: "center" }}
        >
          <div
            style={{
              width: "clamp(5rem, 0.6758rem + 8.0827vw, 10.375rem)",
              height: "clamp(2.8125rem, 1.4046rem + 2.6316vw, 4.5625rem)",
              marginTop: "clamp(1.5rem, 1.3rem + 1vw, 2.5rem)",
            }}
          >
            <Bar data={donationChartData} options={donationChartOptions} />
          </div>
        </div>
      </div>
    </div>
  ))}
</div>


        {/* === Advisors Table === */}
        {["Advisors Status", "Clients Status"].map((label, i) => (
  <div key={i} className="d-flex flex-column" style={{
    width: "100%", borderRadius: "40px", backgroundColor: "white", marginBottom: "2rem"
  }}>
    <div style={{ padding: "40px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
      <div className="d-flex justify-content-between align-items-center">
        <h5 className="m-0" style={{ color: '#383F7A' , fontSize:'clamp(1.125rem, 1.05rem + 0.375vw, 1.5rem)' }}>{label}</h5>
        <span className="fw-bold text-decoration-underline" style={{ cursor: "pointer", color: '#383F7A' , fontSize:'clamp(0.875rem, 0.825rem + 0.25vw, 1.125rem)' }}>View All</span>
      </div>

      <div className="custom-scrollbar" style={{ marginTop: "1rem", overflowX: "auto", paddingBottom: "8px" , fontFamily: "'Open Sans', sans-serif" }}>
        <table className="table mb-0 rounded-4" style={{
          borderRadius: "40px", minWidth: "1450px", tableLayout: "fixed", border: "none", backgroundColor: "white"
        }}>
          <thead className="table-light" style={{
            position: "sticky", top: 0, backgroundColor: "white", zIndex: 1,
            height: 56, borderBottom: "none"
          }}>
            <tr>
              {label === "Advisors Status"
                ? ["Full Name", "Email", "Donations", "Clients", "Joining Date", "Status"].map((th, i) => (
                  <th key={i} style={{ border: "none", color: "#4D98FF" }}>{th}</th>
                ))
                : ["Full Name", "Email", "Inc. Tax Rate", "Total Tax", "Date Added", "QCD Report", "Donation Check"].map((th, i) => (
                  <th key={i} style={{ border: "none", color: "#4D98FF",textAlign: th === "Inc. Tax Rate" ? "center" : "left", }}>{th}</th>
                ))
              }
            </tr>
          </thead>

          <tbody>
            {label === "Advisors Status"
              ? advisors.map((advisor, i) => (
                <tr key={i}>
                  <td style={{ border: "none", color: '#383F7A' }}>{advisor.fullName}</td>
                  <td style={{ border: "none", color: '#383F7A' }}>{advisor.email}</td>
                  <td style={{ border: "none", color: '#383F7A' }}>{advisor.donations}</td>
                  <td style={{ border: "none", color: '#383F7A' }}>{advisor.clients}</td>
                  <td style={{ border: "none", color: '#383F7A' }}>{advisor.joiningDate}</td>
                  <td style={{ ...getStatusStyle(advisor.status), border: "none" }}> <span
                  style={{
    backgroundColor:
      advisor.status === 'High'
        ? '#E2FFF4'
        : advisor.status === 'Medium'
        ? '#FFF7E9'
        : '#FFF0F0',
        paddingLeft:'12px' , paddingRight:'12px',borderRadius:'20px',paddingTop:'2px',paddingBottom:'5px'
   
  }}>{advisor.status}</span> </td>
                </tr>
              ))
              : clients.map((client, i) => (
                <tr key={i}>
                  <td style={{ border: "none", color: '#383F7A' }}>{client.fullName}</td>
                  <td style={{ border: "none", color: '#383F7A' }}>{client.email}</td>
                  <td style={{ border: "none", color: '#383F7A', textAlign:'center' }}>{client.IncTaxRate}</td>
                  <td style={{ border: "none", color: '#383F7A' }}>{client.TotalTax}</td>
                  <td style={{ border: "none", color: '#383F7A' }}>{client.DateAdded}</td>
                  <td style={{ border: "none", color: '#383F7A' ,   }}> 
                    <span style={{paddingLeft:'12px' , paddingRight:'12px',borderRadius:'20px',backgroundColor:'#ECFFF6', color:'#1AA673' }} >{client.QcdReport}</span></td>
                  <td style={{ border: "none", color: '#383F7A' }}>
                     <span style={{paddingLeft:'12px' , paddingRight:'12px',borderRadius:'20px',
                     backgroundColor: client.DonationCheck === 'Pending' ? '#EFEFEF' : '#ECF7FF',
    color: client.DonationCheck === 'Pending' ? '#787878' : '#014FB9', }}  >{client.DonationCheck}</span> </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  </div>
))}

      </div>
    </div>
  );
};

export default Dashboard;
