import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export const Login = ({setUser}) => {
    var [fname,setFname]=useState('');
    var[mail,setMail]=useState('');
    var go=useNavigate();

    var handleSubmit=(event)=>{
        event.preventDefault();
        if(fname&&mail)
        {
            setUser({fname,mail});
            go('/dashboard');
        }
    }
    var getFname=(event)=>{
        setFname(event.target.value);
    }
    var getMail=(event)=>{
        setMail(event.target.value);
    }
    
  return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>Name</label>
            <input type="text" name="fname" onChange={getFname}/>
            <label>Email</label>
            <input type="email" name="mail" onChange={getMail}/>
            <button>Submit</button>
        </form>
    </div>
  )
}
