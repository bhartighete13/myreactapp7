import React from 'react'
import { useState } from 'react';
export const ControlledInputForm = () => {

var[uname,setUname]=useState("");
var[mail,setMail]=useState("");
var[age,setAge]=useState("");
var[people,setPeople]=useState([]);

    var handleSubmit=(event)=>{
        // console.log(event);
        event.preventDefault();//it will stop browser reload and form data will not vanish
        // console.log(event.target[0]);
        // console.log(event.target[0].value);
        // console.log(event.target[1]);
        // console.log(event.target[1].value);
        if(uname && mail && age)
        {
            var person={uname,mail,age};
            setPeople((p) => {return[...p,person]});
            console.log("PeopleInfo:",people);
            setUname("");
            setMail("");
            setAge("");

        }
    }
    var changeUname=(event)=>
    {
        // console.log("Name : ",event.target.value);
        setUname(event.target.value);
    }
    var changeMail=(event)=>
        {
            // console.log("Mail: ",event.target.value);
            setMail(event.target.value);
        }
    var changeAge=(event)=>
        {
                // console.log("Age: ",event.target.value);
                setAge(event.target.value);
        }
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>UserName</label>
            <input type="text" id="uname" onChange={changeUname} value={uname}></input><br/>
            <label>UserEmail</label>
            <input type="email" id="mail" onChange={changeMail} value={mail}></input><br/>
            <label>UserAge</label>
            <input type="number" id="age" onChange={changeAge} value={age}></input><br/>
            <input type="submit" value="Submit"></input><br/>
        </form>
        <h2>{uname}---{mail}---{age}</h2>
       {people.map((person)=>{
        return(
            <div key={person.uname}>
                <h1>{person.uname}--{person.mail}---{person.age}</h1>
            </div>
        )
       })}

    </div>
  )
}
