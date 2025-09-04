import React, { useState, useRef } from "react";

export default function UseRef() {
  const [count, setCount] = useState(0);
  const renders = useRef(0);

  renders.current = renders.current + 1;

  return (
    <div>
      <h2>UseRef</h2>  
      <p>Count: {count}</p>
      <p>Renders: {renders.current}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
