import React from 'react'

export const MyEvent = () => {
    var alertClick=()=>{
        alert("Hello World - external function without parameter ")
    }
    var display=(n)=>{
        alert(n+" Number display from external function call");
    }
return (
    <div>
    <button onClick={alertClick}>Click Me</button>
    <button onClick={()=>display(5)}>Supplied num 5 </button>
    </div>
)
}
