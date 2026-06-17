import React from 'react'
import { useState } from 'react'
const Events = () => {
 // const [state, setState] = useState();
  const [number, setNumber] = useState(1);
    const getAlert = () => {
            alert("This is an alert")
    }
    
    const increment = () => {
           setNumber(number + 1);
    }

    const decrement = () => {
            //setNumber(number - 1);
            if(number >=1){
              setNumber(number - 1);
            }

    }
  return (
    <>
      <button onClick={getAlert}>Get Alert</button>
      <button onClick={increment}>Increment</button>
      <h1>Number:{number}</h1>
      <button onClick={decrement}>Decrement</button>

    </>
  )
}

export default Events