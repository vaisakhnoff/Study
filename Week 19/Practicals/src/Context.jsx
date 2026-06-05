
import React, { createContext, useState } from 'react'

export const themeContext = createContext();


const Context = ({children}) => {
   const [colour,setColour] = useState("")

  return (
    <themeContext.Provider value={{colour,setColour}}>
    {children}
    </themeContext.Provider>
  )
}

export default Context

