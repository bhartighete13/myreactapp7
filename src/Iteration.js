import React from 'react'


var names=["Sameer","Santosh","Areez","Vivek"];
export const Iteration = () => {
  return (
    <div>
       {/* {names}
        {names[0]}
        {names[1]}
        {names[2]} */}

       {names.map((name)=>
    {
        return <h4 key={name}>{name}</h4>
    })}

    </div>
  )
}

