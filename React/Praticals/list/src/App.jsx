import { useState } from 'react'

import './App.css'



function App(){
  const [user,setUser] = useState([]);
  const [userId,setUserId] = useState(1)

  const fetchData = async ()=>{
      
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)

      if(!res.ok) return

      const data = await res.json()

      setUser((prev)=>[...prev,data.name])
      setUserId((prev)=>prev+1)
    } catch (error) {
      console.error(error)
    }
  }
  return (
    <>
     <button onClick={fetchData}>Button</button>
     <ul>
      {user.map((value,index)=>(
        <li key={index}>{value}</li>
      ))}
     </ul>
    </>
  )
}

export default App