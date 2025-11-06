import React, { useEffect } from 'react'
import { useState } from 'react';
export const UserEffectGithubUsers = () => {
    useEffect(()=>{loadUserData();})
    var[results,setResults]=useState([]);
    var loadUserData=async()=>{
        var response=await fetch('https://api.github.com/users')
        var data=await response.json();
        console.log(data);
        setResults(data);
    }
return (
    <div>
        <table>
            <thead>
                <tr>
                <th>User Id</th>
                <th>User Name </th>
                <th>User Image</th>
                <th>User Profile</th>
                <th>html_url</th>
                </tr>
            </thead>
            <tbody>
            {results.map((rec)=>{
                var {id,login,avatar_url,html_url}=rec
        return <tr key={id}>
                    <td>{id}</td>
                    <td>{login}</td>
                    <td><img src={avatar_url} alt="not found" width="70px" height="70px"></img></td>
                <td>
        <a href={html_url}
        target='_blank'
        rel='noreferer'>Click here to visit profile</a>

                    </td>
                    <td>{html_url}</td>
                </tr>
                })}
            </tbody>
            </table>

    </div>
)
}

