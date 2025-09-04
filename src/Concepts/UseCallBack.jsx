import React, { useState, useEffect, useCallback } from "react";

export default function UseCallBack() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Mounted!");
  }, []);

  // useCallback with [] -> keeps the same function across renders
  const handleClick = useCallback(() => {
    console.log("Clicked!");
  }, []);

  return (
    <div>
        <h2>UseCallback</h2>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}
