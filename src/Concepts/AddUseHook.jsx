import React, { useState } from 'react'
import AddNumhook from './AddNumhook'

const AddUseHook = () => {
    const[num1, setNum1] = useState()
        const[num2, setNum2] = useState()

    const [num , Add] = AddNumhook()
  return (
    <div >
        <input type="number" value={num1}
        onChange={(e) => setNum1(Number(e.target.value))} />
        <input type="number" value={num2}
        onChange={(e) => setNum2(Number(e.target.value))} />

        <button onClick={()=>Add(num1,num2)} >Sum Numbers</button>

        <h2>Sum is: {num}</h2>
        
    </div>
  )
}

export default AddUseHook