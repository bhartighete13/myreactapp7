import React, { useEffect } from 'react'
import { useState } from 'react';

export const UseEffectChangeName2 = () => {

    
    var[name,setName]=useState("Geeta");
    var changeName=()=>{
        setName("Seeta");
    }
    var [initial,setInitial]=useState("Bharti");
    var changeInitial=()=>{
        setInitial("Aarti");
    }

    useEffect(()=>{alert("Good Evening All...")},[initial])
  return (
    <div>
        <button onClick={changeName}>Change Name</button>
        <h4>{name}</h4>
        <button onClick={changeInitial}>Change initial</button>
        <h4>{initial}</h4>

    </div>
  )
}
