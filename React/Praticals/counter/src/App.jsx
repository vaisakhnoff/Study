import { useState , useEffect } from 'react'

import './App.css'
import Profile from './Profile';

function App() {
  
  const [count,setCount] = useState(1);
  const [user,setUser] = useState(null);

const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
 

useEffect(()=> {
  const fetchUser = async ()=>{

    try {
      
    setLoading(true);

    setError(null)

    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${count}`)
    
     if(!response.ok)throw new Error("Failed to fetch")

       const userData = await response.json();
       setUser(userData)
    } catch (error) {
      setError(error.message)
      setUser(null)
    } finally{
      setLoading(false)
    }

  }

  fetchUser()

},[count])


  const increment = ()=>{
    setCount(count+1)
  };

  const decrement = ()=>{
    setCount(count-1);
  }
 
  return (
    <>
    <h1>User Id : {count}</h1>

    {user ? 
      <Profile user={user}/>
     : 
      <h2>Fetching data...</h2>
    }
     <button onClick={increment}>Increment</button>
     <button onClick={decrement}>Decrement</button>
    </>
  )
}

export default App
