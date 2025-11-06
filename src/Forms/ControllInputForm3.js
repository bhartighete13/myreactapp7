import React from 'react'
import { useState } from 'react';
export const ControllInputForm3 = () => {
    var [uname,setUname]=useState("");
    var [email,setEmail]=useState("");
    var [age,setAge]=useState("");
    var [people,setPeople]=useState([]);

    var changeName=(event)=>{
        setUname(event.target.value);
    }
    var changeEmail=(event)=>{
        setEmail(event.target.value);
        
    }

    var changeAge=(event)=>{
        setAge(event.target.value);
    }
    var handleSubmit=(event)=>{
         console.log(event);
        event.preventDefault();
        if(uname && email && age)
            {
                var person={uname,email,age};
                setPeople((p) => {return[...p,person]});
                console.log("PeopleInfo:",people);
               
            
            setUname("");
            setEmail("");
            setAge("");
            }
    }
  return (
    <div>

        <form onSubmit={handleSubmit}>
            <label>User Name</label>
            <input type="text" id="uname" onChange={changeName} value={uname}/><br/>
            <label>User Email</label>
            <input type="email" id="email" onChange={changeEmail} value={email} /><br/>
            <label>User Age</label>
            <input type="number" id="age" onChange={changeAge} value={age} /><br/>
            <input type="submit" value="Submit"></input>
        </form>
        <h3>{uname}----{email}----{age}</h3>
        {people.map((person)=>{
        return(
            <div key={person.uname}>
                <h1>{person.uname}--{person.email}---{person.age}</h1>
            </div>
        )
       })}
    </div>
  )
}
