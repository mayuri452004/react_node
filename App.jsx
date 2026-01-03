import React, { useEffect, useState } from 'react'
import axios from 'axios'
function App() {
  const[data,setData]=useState([])
  const[text,setText]=useState("");

   function handleChange(e){
    setText(e.target.value)
    console.log(e.target.value);
  }


const handleClick = async ()=> {
  console.log("button clicked");
  await axios.post("http://localhost:3000/addName",{
    "name":text
  })
 
    console.log("button click");
    const response = await axios.get('http://localhost:3000/mayuri')
    console.log(response.data);
    setData(response.data)

  }

 
  return (
    <div>
      <input type="text" onChange={handleChange} value={text} />
      <button onClick={handleClick}>click</button>
      {
        data.length !=0?
        data.map((item)=>(
          <h1>{item.name}</h1>
        )):
        <h1>loading....</h1>
      }
    </div>
  )
}

export default App