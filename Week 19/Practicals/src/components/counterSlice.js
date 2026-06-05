import { createSlice } from "@reduxjs/toolkit";

 const counterslice = createSlice({
    name:"counter",
    initialState:{
         value:0,
         direction:"up"
    },
    reducers:{
        increment :(state)=>{
            state.value+1
        },
        decrement :(state)=>{
            state.value-1
        },
        setDirection :(state,action)=>{
            state.direction = action.payload
        }
    }
})

export const {increment,decrement,setDirection} = counterslice.actions

export default counterslice.reducer
