import React from 'react'
import { useState } from 'react'
export const MultipleInputForm = () => {
    var[person,setPerson]=useState({uname:"",mail:"",age:"",pass:""})
    var handleSubmit=(event)=>{
        // console.log(event);
        event.preventDefault();//it will stop browser reload and form data will not vanish
        // console.log(event.target[0]);
        // console.log(event.target[0].value);
        // console.log(event.target[1]);
        // console.log(event.target[1].value);
       
    }
    var getData=(event)=>{
        console.log("Event:",event.target.id);
        console.log("value: ",event.target.value);
        // console.log(event.target.mail);
        // console.log(event.target.mail.value);  
        // console.log(event.target.age);
        // console.log(event.target.age.value);
    }
  return (
    <div>
<form onSubmit={handleSubmit}>
            <label>UserName</label>
            <input type="text" id="uname" onChange={getData} ></input><br/>
            <label>UserPassword</label>
            <input type="text" id="pass" onChange={getData} ></input><br/>
            <label>UserEmail</label>
            <input type="email" id="mail" onChange={getData}></input><br/>
            <label>UserAge</label>
            <input type="number" id="age" onChange={getData} ></input><br/>
            <input type="submit" value="Submit"></input><br/>
        </form>

    </div>
  )
}
