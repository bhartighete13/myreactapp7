import React, { useEffect } from 'react'
import { useState } from 'react';
export const UseEffectGitHubUsers4 = () => {
    
useEffect(()=>{loadUserData();})
    var[results,setResults]=useState([]);
    var loadUserData=async()=>{
                var response=await fetch('https://api.github.com/users');
                var data=await response.json();
                console.log(data);
                setResults(data);
    }
  return (
    <div>
        <table>
            <thead>
            <tr>
                <td>User ID</td>
                <td>User Name</td>
                <td>User Image</td>
                <td>User Profile</td>

            </tr>           
             </thead>
             <tbody>
                {results.map((rec)=>{
                    var{id,login,avatar_url,html_url}=rec;
                    return <tr>
                        <td>{id}</td>
                        <td>{login}</td>
                        <td><img src={avatar_url} alt="not found" width="150px" height="150px"/></td>
                        <td>
                            <a href={html_url} target='_blank' rel='noreferer'>Click Profile</a>
                        </td>

                    </tr>
                })}
             </tbody>
           
        </table>


    </div>
  )
}
