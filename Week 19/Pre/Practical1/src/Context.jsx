import { createContext, useState } from "react";

export const countContext = createContext();

 const Context = ({children}) =>{

    const [value,setValue] = useState(0);

    return (
   <countContext.Provider value={{value,setValue}}>
    {children}
    </countContext.Provider>
    )
 
}

export default Context