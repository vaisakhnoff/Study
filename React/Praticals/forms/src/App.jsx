import { useState , useRef,useEffect } from 'react'

import './App.css'

function App() {

  const [name,setName] = useState("");

  const inputRef = useRef(null);

  const buttonRef = useRef(null);


  useEffect(()=>{
    inputRef.current.focus()
  },[]);

  const handleSubmit =(e)=>{
    e.preventDefault();

    if(name.trim() === ""){
      alert("Name cannot be empty");
      return
    }

    console.log("Submitted name :",name);
    setName("")

    buttonRef.current.style.backgroundColor = 'red';
  }
  return (
    <>
   <h2>Controlled form example</h2>

  <form onSubmit={handleSubmit}>
  <label> Enter your name :</label>
  <input ref={inputRef}
          type='text'
          value={name}
          onChange={(e)=>setName(e.target.value)}
          placeholder='Enter your name'
           />
           <button type='submit'  ref={buttonRef}> Submit</button>
           </form>  
    </>
  )
}

export default App
