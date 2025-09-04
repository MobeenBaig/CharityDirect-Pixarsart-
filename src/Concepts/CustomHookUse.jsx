import React from "react";
import CustomHook from "./CustomHook";

export default function CustomHookUse() {
  const [greeting, changeGreeting] = CustomHook();

  return (
    <div>
      <h2>Custom Hook Example</h2>
      <p>{greeting}</p>
      <button onClick={() => changeGreeting("Hello React!")}>
        Change Greeting
      </button>
    </div>
  );
}
