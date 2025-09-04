import React from 'react'

const Hoisting = () => {
   try {
    console.log(a);
    var a = 'hello';
    console.log(b);
    let b = 'abc';
  } catch (err) {
    console.error("Error:", err.message);
  }
  return (
    <div>Hoisting</div>
  )
}

export default Hoisting