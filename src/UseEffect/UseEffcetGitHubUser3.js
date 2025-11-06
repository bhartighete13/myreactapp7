import React from 'react'

export const UseEffcetGitHubUser3 = () => {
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
        


    </div>
  )
}
