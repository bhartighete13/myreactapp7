import React, { useEffect } from 'react'
import { useState } from 'react';
export const UseEffectChangeName = () => {
    var [initial,setInitial]=useState("Bharti");
    var[mount,setMount]=useState(false);
    useEffect(()=>{
    if(mount===true)
   {
      alert("Good Evening All")
    }
      else
      {setMount(false);}},
      [initial,mount]);
    
    var [name,SetName]=useState("Geeta");
    var changeName=()=>{
        SetName("Sita");
    }

    var changeInitial=()=>{
        setInitial("Aarti");
        setMount(true);
    }
  return (
    <div>
        <button onClick={changeName}>Change Name</button>
        <h4>{name}</h4>
        <button onClick={changeInitial}>Change Name</button>
        <h4>{initial}</h4>
    </div>
  )
}

