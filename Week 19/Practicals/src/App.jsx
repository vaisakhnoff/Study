
import { useState } from 'react'
import './App.css'
import Counter from './components/Counter'




function App(){

  const [value,setValue] = useState(0);
  return(
    <>
      <button onClick={()=>setValue((v)=>v+1)}>Increment</button>
      <h1>{value}</h1>
      <button onClick={()=>setValue((v)=>v-1)}>Decrement</button>
    </>
  )
}

export default  App