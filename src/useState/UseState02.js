import React from 'react'
import { useState } from 'react';
export const UseState02 = () => {

    var name="bharti";

    console.log(useState());
    console.log(useState("hello"));
    console.log(useState("hello")[0]);
    var[count,setCount]=useState(0);
    var increase=()=>{
        count=count+1;
        setCount(count);
    }

var  changeName=()=>{
    console.log(name);
        name="Aarti";
        console.log(name);
    }
  return (
    <div>
<button onClick={changeName}>Change Name</button>
<h4>{name}</h4>

<button onClick={increase}>Add</button>
<h4>{count}</h4>


    </div>
  )
}
