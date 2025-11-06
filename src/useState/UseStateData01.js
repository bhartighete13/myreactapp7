import React from 'react'
import { useState } from 'react';
export const UseStateData01 = () => {
  var name="Raj";
  console.log(useState());
  console.log(useState("Hello"));
  console.log(useState("Hello")[0]);
  var returnArray=useState("Merry");
  //console.log(returnArray[0]);
  //console.log(returnArray[1]);
  var[data ,setData]=useState("merry");
  var[counter,setCounter]=useState(0);
    var changeName=()=>{
        // console.log(name);
        // name="Rahul";
        // console.log(name);
        setData("Jagan");
    }
    var changeCounter=()=>{
    counter=counter+1;
      setCounter(counter);
    }

  return (
    <div>
      
        <button onClick={changeName}>Change Name</button>
        <h4>{data}</h4>
      
        <button onClick={changeCounter}>Change counter</button>
        <h4>{counter}</h4>
    </div>
  )
}
