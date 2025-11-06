import React from 'react'
import { useState } from 'react';

export const MultipleInputForms2 = () => {
    var[person,setPerson]=useState({uname:"",email:"",age:"",pass:""});
    var[people,setPeople]=useState([]);
    var getData=(event)=>{
        
        console.log(event.target.id);
        console.log(event.target.value);
        var key=event.target.id;
        var data=event.target.value;
        setPerson({...person,[key]:data});

    }
    var handleSubmit=(event)=>{
        event.preventDefault();
        if(person.uname && person.email && person.age &&person.pass)
        {
            setPeople((p)=>{return [...p,person]});
           
        }
        setPerson({uname:"",email:"",age:"",pass:""});
    }

return (
    <div>
        
        <form onSubmit={handleSubmit}>
            <label>User Name</label>
            <input type="text" id="uname" onChange={getData} value={person.uname}/><br/>
            <label>User Mail</label>
            <input type="email" id="email"  onChange={getData} value={person.email}/><br/>
            <label>User Age</label>
            <input type="number" id="age"  onChange={getData} value={person.age} /><br/>
            <label>User Password</label>
            <input type="password" id="pass"  onChange={getData} value={person.pass} /><br/>
            <input type="submit" value="Submit"/>
            </form>
            {people.map((p)=>{
                return (
                    <div key={p.uname}>
                    <h2>{p.uname}--{p.mail}---{p.age}--{p.pass}</h2>
                    </div>
                )
            })}
            
       
    </div>
)
}
