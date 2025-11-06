import React from 'react'
import { useRef } from 'react';
import { useEffect } from 'react';
export const UseRefHook = () => {

    var divContainer=useRef(null);
    var h1Container=useRef(null);
    var formContainer=useRef(null);
    console.log(divContainer);
    var changeDiv=()=>{
    console.log(divContainer);
    console.log(divContainer.current.style);
    divContainer.current.style.border="2px solid black";
    }
    var changeH1=()=>{
        console.log(h1Container);
        h1Container.current.style.color="blue";
        h1Container.current.style.backgroundColor="pink";


    }
    useEffect=(()=>{
        formContainer.current.children[0].focus();
    },[])
    var clearForm=()=>
    {
        formContainer.current.reset();
    }
    var loadForm=()=>{
        formContainer.current.children[0].value="ABC";
        formContainer.current.children[1].value="XYZ";
        formContainer.current.children[2].value="PQR";
    }
return (
    <div ref={divContainer} onClick={changeDiv}>
    <h1 ref={h1Container} onClick={changeH1}>Welcome to useRef Hook</h1>
    <form ref={formContainer}>
        <input type="text" id="first"/>
        <input type="text" id="second"/>
        <input type="text" id="third"/>
    </form>
    <button onClick={clearForm}>CLEAR</button>
    <button onClick={loadForm}>LOAD</button>
    </div>
)
}
