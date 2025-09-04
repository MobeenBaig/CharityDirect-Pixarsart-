import React, { useState } from "react";

function Conditional() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      <h1> Conditional Rendering </h1>

      {/* Conditional Rendering */}
      {/* {isLoggedIn ? (
        <p>Hello, User! You are logged in.</p>
      ) : (
        <p>Please log in to see your toys.</p>
      )}

      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
        {isLoggedIn ? "Logout" : "Login"}
      </button> */}

      {
        isLoggedIn ? ('welcome'):('Please Login First')
      }
      <button onClick={()=> setIsLoggedIn(!isLoggedIn)} >
        {isLoggedIn?('Logout'):('Login')}
      </button>
    </div>
  );
}

export default Conditional;
