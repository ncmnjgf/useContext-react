
import React, { useState ,createContext } from 'react';
import ComponentB from './ComponentsB';


export const userContext = createContext();
const ComponentA = () => {

    const [user,setuser] = useState("Bandgar")
  return (
    <div className='box'>
    <h1>ComponentA</h1>
    <h2>{`Hello ${user}`}</h2>

    <userContext.Provider value={user}>
                <ComponentB user={user}/>
    </userContext.Provider>

    </div>
  )
}

export default ComponentA