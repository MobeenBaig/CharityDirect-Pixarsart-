import React from "react";
import Toy from "./Toy";

function parent() {
  const toys = ["Car", "Bike", "Bicycle"];

  return (
    <div>
      <h1>Toy Store</h1>
      {toys.map((toy, index) => (
        <Toy key={index} name={toy} price={index * 10 + 20} />
      ))}
    </div>
  );
}

export default parent;
