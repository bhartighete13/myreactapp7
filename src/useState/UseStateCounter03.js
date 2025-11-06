import React from 'react'
import { useState } from 'react';
export const UseStateCounter03 = () => {
    var[count,setCounter]=useState(0);
    var increase=()=>{
        count=count+1;
        setCounter(count);
    }
    var decrease=()=>{
        count=count-1;
        setCounter(count);
    }
  return (
    <div>
        <button onClick={increase}>Increase</button>
        <h3>{count}</h3>
        <button onClick={decrease}>Decrease</button>
    </div>
  )
}
