import React from 'react'
import { useRef } from 'react';
export const UseRefHook = () => {
    var divContainer=useRef(null);
    var h1Container=useRef(null);
    console.log(divContainer)
    var changeDiv=()=>{
        console.log(divContainer)
        divContainer.current.style.backgroundColor="red";
        divContainer.current.style.boreder="2px solid black";
    }
    var changeH1=()=>{
        h1Container.current.style.color="blue";
    }
  return (
    <div ref={divContainer} onClick={changeDiv}>
        <h1 ref={h1Container} onClick={changeH1}>Welcome to UseREf Hook</h1>
    </div>
  )
}
