import React from 'react'
import { useState } from 'react';
export const ControlledInputForm2 = () => {
    var[uname,setUname]=useState("");
    var[mail,setMail]=useState("");
    var[age,setAge]=useState("");
   var[people,setPeople]=useState([]);

    var changeUname=(event)=>{
       // setUname()
       console.log(event.target.id);
       console.log(event.target.value);
       setUname(event.target.value)
    }
    var changeMail =(event)=>{
        console.log(event.target.id);
        console.log(event.target.value);
        setMail(event.target.value)
    }
    var changeAge =(event)=>{
        console.log(event.target.id);
        console.log(event.target.value);
        setAge(event.target.value)
    }
    var handleSubmit=(event)=>{
        console.log(event);
        event.preventDefault();
        var person={uname,mail,age};
        if(uname && mail && age)
        {
            setPeople((p)=>[...p,person]);
            console.log(person);
            setUname("");
            setMail("");
            setAge("");

        }

    }
  return (
    <div>

        <form onSubmit={handleSubmit}>
            <label>User Name</label>
            <input type="text" id="uname" onChange={changeUname} value={uname}/><br/>
            <label>User Mail</label>
            <input type="email" id="email"  onChange={changeMail} value={mail}/><br/>
            <label>User Age</label>
            <input type="number" id="age"  onChange={changeAge} value={age} /><br/>
            <input type="submit" value="Submit"/>
            <h2>{uname}--{mail}---{age}</h2>
        </form>

        {people.map((p)=>{
return (<h4 key={p.uname} >{p.uname}---{p.mail}---{p.age}</h4>)
        })}
    </div>
  )
}
