import React, { useState } from 'react'

const AddNumhook = () => {
  
    const [num , setNum] = useState()

    const Add = (num1 , num2)=>{
        return setNum(num1 + num2)
    }
    return[num,Add]
}

export default AddNumhook