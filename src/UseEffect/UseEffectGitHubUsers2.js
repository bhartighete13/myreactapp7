import React, { useEffect } from 'react'

import { useState } from 'react';
export const UseEffectGitHubUsers2 = () => {
useEffect(()=>{loadUserData();})
var[results,setResults]=useState([]);
    var loadUserData = async()=>{
    var response=await fetch('https://api.github.com/users');
    var data=await response.json();
    setResults(data);
    }
return (
    <div>
        <table>
            <thead>
                <tr>
                    <th>User Id</th>
                    <th>User Name</th>
                    <th>User Image</th>
                    <th>User Profile</th>
                </tr>
            </thead>
            <tbody>
                {results.map((rec)=>{
                    var{id,login,avatar_url,html_url}=rec;
                    return <tr key={id}>
                        <td>{id}</td>
                        <td>{login}</td>
                        <td><img src={avatar_url} alt="not found" width="70px" height="70px"></img></td>
                        <td><a href={html_url} target="_blank" rel="noreferer">Click here to visit profil</a></td>
                    </tr>
                })}
            </tbody>
        </table>

    </div>
)
}
