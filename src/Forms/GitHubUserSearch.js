import React, { useEffect } from 'react'
import { useState } from 'react';

export const GitHubUserSearch = () => {
    var[users,setUsers]=useState([]);
    var [guser,setGuser]=useState("");
    var[guserDetails,setguserDetails]=useState({})
    const [warningMessage, setWarningMessage] = useState("");
    var getAllUser=async()=>{
        var response=await fetch('https://api.github.com/users');
        var data=await response.json(); 
        setUsers(data);   
    }
    useEffect(()=>{
        getAllUser();
        console.log(users);
},[])
var getUser=(event)=>{
    setGuser(event.target.value)
}
var handleSubmit=(event)=>{
    event.preventDefault();
    if(guser==="")
    {
        setWarningMessage("");
        setguserDetails({});
        alert("Please Enter Name and then Submit ")
    }
    if(guser)
    {
        var guserObject=users.find((user)=>{
            return user.login===guser;
        })
        setguserDetails(guserObject);
    }
    if(guserObject)
    {
        setWarningMessage("");
        setguserDetails(guserObject);
    }
    else{
        setWarningMessage("Sorry User Does not exist");
        setguserDetails({});
    }
}

return (
    <div>
        <form onSubmit={handleSubmit}>
            <label>Enter the User Name that you would like to search</label>
            <input type="text" id="guser" name="guser" onChange={getUser}/>
            <input type="submit" value="submit"/>
        </form>
   {/* <h3>{guserDetails.id},{guserDetails.login}</h3>
    <img src={guserDetails.avatar_url} alt="not found" width="100px" height="200px" />   */}
    {warningMessage}
    <FoundUser guserDetails={guserDetails}></FoundUser>
        {users.map((user)=>{
            // return <h1 key={user.login}>{user.login}</h1>
            return <UserList key={user.id}{...user}></UserList>
        })}
    </div>
)
}
var UserList=(user)=>{
    return (
        <>
        <h1>{user.login}
        <a href={user.html_url} target="_blank" 
        rel="noreferrer"> Profile Link</a>
        </h1>
        </>
    )

}
var FoundUser=({guserDetails})=>{
    return(
        <>
        <h3>{guserDetails.id},{guserDetails.login}</h3>
        <img src={guserDetails.avatar_url} alt="not found" width="100px" height="200px" />
        </>
    )

}