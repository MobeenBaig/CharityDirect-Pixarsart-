import React, { useEffect } from 'react'
import { useState } from 'react';
const UseEffect = () => {
 const [count, setCount] = useState(0);
 console.log('before return')
    useEffect(()=>{
        console.log("Component mounted");
        
        return ()=>{
        console.log('Component will unmount')}

    },[])

    //Runs when count changes (componentDidUpdate for count)
  useEffect(() => {
      console.log("Count updated:", count);
  }, [count]);
   

  //Runs on every render (no dependency)
  useEffect(() => {
    console.log("Component rendered or updated");
  });


  return (
    <div><h2>UseEffect</h2>
        <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      
    </div>
  )
}

export default UseEffect