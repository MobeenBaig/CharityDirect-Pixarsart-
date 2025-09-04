import React, { useState } from 'react'

const State = () => {

    const [count , SetCount] = useState(0)
  return (
    <div>
        <h2>State</h2>
        <p>Count:{count}</p>
        <button onClick={()=>SetCount(count+1)}  >count</button>
    </div>
  )
}

export default State