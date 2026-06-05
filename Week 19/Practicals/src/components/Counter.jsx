import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, reset } from './counterSlice';

const Counter = () => {

    const value = useSelector((state)=>state.counter.count)
     const dispatch = useDispatch();

      return(
       <>
       <h1>{value}</h1>
       <button onClick={()=> dispatch(decrement())} >Increment</button>
        <button onClick={()=> dispatch(increment())} >Decrement</button>
            <button onClick={()=>dispatch(reset())} >Reset</button>
    
    
       </>
        )
}

export default Counter;
