import React, { useState, useMemo } from "react";

export default function UseMemo() {
  const [count, setCount] = useState(0);

  // Expensive calculation
  const double = useMemo(() => {
    console.log("Calculating double...");
    return count * 2;
  }, [count]); // only recalculates when count changes

  return (
    <div>
        <h2>UseMemo</h2>
      <p>Count: {count}</p>
      <p>Double: {double}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      
    </div>
  );
}
