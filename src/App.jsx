import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./Pages/Dashboard";
import FinancialAdvisors from "./Pages/FinancialAdvisors";
import AddClient from "./Pages/AddClient";
import AddAdvisors from "./Pages/AddAdvisors";
import Partners from "./Pages/Partners";
import Users from "./Pages/Users";
import Role from "./Pages/Role";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
                <Route path="financial-advisors" element= {<FinancialAdvisors /> }/>
                <Route path="clients" element= {<AddAdvisors/> }/>
                                <Route path="partners" element= {<Partners/> }/>
                                                                <Route path="users" element= {<Users/> }/>
                                                                <Route path="roles" element= {<Role/> }/>



       
      </Routes>
    </Router>
  );
}

export default App;
