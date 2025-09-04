import React, { useEffect, useState } from 'react'
import axios from 'axios'
export default function Axios() {

    const [data , SetData] = useState([])
    const [loading , SetLoading] = useState(true)
    const [error , SetError] = useState(null)

    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/posts")
        .then((response)=>{
            SetData(response.data)
            SetLoading(false)
            console.log(response.data)
        })
        .catch((err)=>{
            SetError(err.message)
            SetLoading(false)
        })
    },[])
if (loading) return <p>Loading data...</p>;
  if (error) return <p>Error: {error}</p>;
  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {/* {data.slice(0, 5).map((post) => (
          <li key={post.id}>
            <p>{post.title}</p>
            <p>{post.body}</p>
          </li>
        ))} */}
       <p>{data[0].title}</p> 
      </ul>
    </div>

  )
}
