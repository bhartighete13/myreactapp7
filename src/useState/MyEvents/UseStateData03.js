import React from 'react'
import { useState } from 'react';
export const UseStateData03 = () => {
    var[name,setname]=useState("Raj");
    var changeName=()=>{
        setname("Rahul");
    }
  return (
    <div>
        
        <button onClick={changeName}>Change</button>
        <h3>{name}</h3>
    </div>
  )
}
