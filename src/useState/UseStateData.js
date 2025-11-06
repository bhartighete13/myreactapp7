import React from 'react'

export const UseStateData = () => {

    var name="Raj";
    var changeName=()=>{
        console.log(name);
        name="Rahul";
        console.log(name);
    }
  return (
    <div>
        <h4>{name}</h4>
        
        <button onClick={changeName}>Change Name</button>

    </div>
  )
}
