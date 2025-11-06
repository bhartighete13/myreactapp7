import React from 'react'
import { useState } from 'react'
const MultipleInputForms = () => {
    var [person,setPerson]=useState({uname:"",mail:"",age:"",password:""})
    var [people,setPeople]=useState([]);
    var handleSubmit=(event)=>{
        event.preventDefault();
        if(person.uname&&person.mail&&person.age&&person.password)
        {
          setPeople((p)=>{return[...p,person]})
        }
        setPerson({uname:"",age:"",mail:"",password:""})
    }
    var getData=(event)=>
    {
        // console.log(event.target.name)
        // console.log(event.target.value)
        var key=event.target.name
        var data=event.target.value
        console.log(key,data)
        setPerson({...person,[key]:data})
        console.log(person);
    }
    var handleSubmit=()=>{
      
    }
  return (
    <div>
       <form onSubmit={handleSubmit}>
        <label>UserName</label>
        <input type="text" id="uname" name="uname" value={person.uname} onChange={getData}/><br/>
        <label>UserEmail</label>
        <input type="email" id="mail" name="mail" value={person.mail} onChange={getData} /><br/>
        <label>UserAge</label>
        <input type="number" id="age" name="age" value={person.age} onChange={getData}/><br/>
        <label>UserPassword</label>
        <input type="password" id="password" name="password" value={person.password} onChange={getData}/><br/>
        <button type="submit">SUBMIT</button>
      </form>
      {people.map((person)=>{
        return(
          <div key={person.uname}>
            <h1>{person.uname} --{person.age}--{person.mail}--{person.password}</h1>
          </div>
        )
        
        
        })}
    </div>
  )
}

export default MultipleInputForms
