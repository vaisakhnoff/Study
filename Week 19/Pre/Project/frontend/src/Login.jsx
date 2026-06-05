
import React, { useState } from 'react'

const Login = () => {

      const [name,setName] = useState('');
      const [password,setPassword] = useState('');
    

      const handleData = ()=>{
      
        if(name==names && password== passwords){

                 try {
                    
                 } catch (error) {
                    
                 }
        }
      }
  return (
    <div>
       <input   type="text"  placeholder='name' onChange={(e)=>setName(e.target.value)} value={name}/>

       <input type="text" placeholder='password' onChange={(e)=>setPassword(e.target.value)}  value={password}/>

       <button onClick={handleData}>Login</button>
    </div>
  )
}

export default Login
