import React from 'react'
import { useState } from 'react';
export const Display = () => {

    var[data,setData]=useState(1);
return (
    <div>
        {data===0?'data is 0':<NotZero/>}

    </div>
)
}

const NotZero=()=>{
    return (
    <div style={{width:"200px",height:"400px" ,backgroundColor:"lightblue"}}>
        <h3>NotZero Componemt</h3>
    </div>
)}
