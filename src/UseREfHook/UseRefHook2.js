import React from 'react'
import { useRef } from 'react';

export const UseRefHook2 = () => {

var divContainer= useRef(null);
var h1Container= useRef(null);
var formContainer=useRef(null);

console.log(divContainer);
    var changeDiv =()=>{    
        console.log(divContainer);
        divContainer.current.style.border="2px solid black";
    }
    var changeH1=()=>{
        h1Container.current.style.color="red";
        h1Container.current.style.backgroundColor="blue";
    }
    var clearForm=()=>{
        formContainer.current.reset();
    }
    var loadForm=()=>{
        console.log( formContainer.current.children[0].id);  
        console.log( formContainer.current.children[1].id);
        console.log( formContainer.current.children[2].id);
        formContainer.current.children[0].value="ABC";
        formContainer.current.children[1].value="XYZ";
        formContainer.current.children[2].value="pqr";
       
    }
return (
    <div ref={divContainer} onClick={changeDiv}>
        This is Div
        <h1 ref={h1Container} onClick={changeH1}>Welcome to UseRef Hook</h1>
        <form ref={formContainer}>
            <input type="text" id="first"/>
            <input type="text" id="second"/>
            <input type="text" id="third"/>
            
        </form>
            <button onClick={clearForm}>Clear</button>
            <button onClick={loadForm}>Load Form</button>
    </div>
)
}
