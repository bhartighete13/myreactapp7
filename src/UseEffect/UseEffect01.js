import React from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
export const UseEffect01 = () => {
    const[name,setName]=useState("Bharti");
 
    const changeName=()=>{
        setName("Arti");
    };
    useEffect(()=>{
        alert("Hello,Good Evening All");
    });
   
  return (
    <div>
<button onClick={changeName}>Change Name</button>
<h3>{name}</h3>

    </div>
  )
}
