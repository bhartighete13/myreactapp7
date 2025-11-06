import React, { useEffect } from 'react'
import { useState } from 'react';
export const GithubUserSearch2 = () => {
    var[suser,setSuser]=useState("");
    var[founduser,setFounduser]=useState({});
useEffect(()=>{loadUserData();},[])
var[results,setResults]=useState([]);
    var loadUserData=async()=>{
        var response=await fetch('https://api.github.com/users');
        var data=await response.json();
        console.log(data);
        setResults(data);
    }
    var getUser=(event)=>{
        setSuser(event.target.value);
    }
    var handleSubmit=(event)=>
    {
        event.preventDefault();
        console.log("id is :",event.target.id);
        console.log("Value is :",event.target.value);
        if(suser)
        {
        var founduser=  results.find((user)=>{
            return user.login==suser;
            })
        }
        setFounduser(founduser);
    }
return (

    <div>
<h3>{suser}</h3>
    <form onSubmit={handleSubmit}>
    <label>Enter Name that you want to search</label>
    <input type="text" id ="suser" name="suser" onChange={getUser}/>
    <input type="submit" value="Submit"/>
    </form>

 {/* <h2>{founduser.id}----{founduser.login}</h2> */}
 <FoundUserDetails founduser={founduser}/>
    {results.map((user)=>{
        // return <h3>{res.id}---{res.login}</h3>
        return <SingleUser user={user}></SingleUser>
    })}

    </div>
)
}

const SingleUser=({user})=>{
    var {id,login,avatar_url,html_url}=user;
    return (
        <>
        <h3>{id}  {login}
         {/* <h3><img src={avatar_url} alt="not Found" width="100px"/></h3> */}
         <a href={html_url} target='_blank' rel='noreferer'>User Profile</a></h3>
        </>
    )
}
const FoundUserDetails=({founduser})=>{
    var {id,login,avatar_url}=founduser;
    return(
        <>
        <h3>{id}---{login}</h3>
         <h3><img src={avatar_url} alt="not Found" width="100px"/></h3>
        </>
    )
}