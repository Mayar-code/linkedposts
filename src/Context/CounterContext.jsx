import { createContext, useState } from "react";

const Context =  createContext()

  export default function ContextProvider({children}){

   const [counter, setcounter] = useState(0)   
   

    return <Context.Provider value={counter} > 
          
          {children}

     </Context.Provider>
}

