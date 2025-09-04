import { useState } from "react";

// ✅ Custom Hook that updates greeting
function CustomHook(initial = "Hello World!") {
  const [greeting, setGreeting] = useState(initial);

  const changeGreeting = (newGreeting) => {
    setGreeting(newGreeting);
  };

  return [greeting, changeGreeting];
}

export default CustomHook;
