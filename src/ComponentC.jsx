import React from 'react';
import { useContext } from 'react';
import { userContext } from './ComponentA';
import ComponentD from './ComponentD';
import { createContext } from 'react';
const ComponentC = () => {
    const user = useContext(userContext)
  return (
    <div className='box'>
    <h1>ComponentC</h1>
    <h2>{`Hello Again ${user}`}</h2>
    <ComponentD />

    </div>
  )
}

export default ComponentC;