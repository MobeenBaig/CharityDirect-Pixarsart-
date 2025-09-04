import React from "react";

// 1️⃣ Higher-Order Component (HOC) for authentication
const withAuth = (WrappedComponent) => {
  return (props) => {
    const isLoggedIn = true; // Change to false to test the "Please login!" message
    return isLoggedIn ? <WrappedComponent {...props} /> : <p>Please login!</p>;
  };
};

// 2️⃣ Original component
const Dashboard = ({name,id}) => {
  return <h2>Dashboard Content name {name} and id {id}</h2>;
};

// 3️⃣ Wrapped component using HOC
const ProtectedDashboard = withAuth(Dashboard);

// 4️⃣ Main App component
const Hoc = () => {
  return (
    <div>
      <h1>HOC Demo</h1>
      <ProtectedDashboard name={'abc'} id={1} />
    </div>
  );
};

export default Hoc;
