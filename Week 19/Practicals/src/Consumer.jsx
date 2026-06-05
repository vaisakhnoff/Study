
import React, {useContext, useState } from "react";
import Context, { themeContext } from "./Context";


   

function Consumer(){
  const {colour,setColur} = useContext(themeContext)

  return (
    <>
    <div style={{color :colour}}>
          <h1>Hi all</h1>

    </div>
    
    </>
  )
}

export default Consumer