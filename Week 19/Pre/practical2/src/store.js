import { configureStore } from "@reduxjs/toolkit";
 import countreducer from './slice';
export const store = configureStore({
    reducer :{
        counter: countreducer
    }
})