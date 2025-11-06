import React from 'react'
import { useState } from 'react';
export const UseStateCounter = () => {
    var[count,setCount]=useState(0);
    var increase=()=>{
        count=count+1;
        setCount(count);
    }

    var decrease=()=>{
    count=count-1;
    setCount(count);
    }
  return (
    <div>
    <button onClick={increase}>ADD</button>
    <h4>{count}</h4>
    <button onClick={decrease}>SUB</button>
    

    </div>
  )
}
