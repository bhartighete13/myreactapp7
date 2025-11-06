import React from 'react'
var students=[{id:100,name:"Roahn"},
    {id:101,name:"Soahn"},
    {id:102,name:"Rahul"},
    {id:103,name:"Megha"}]
/*export const Iteration2 = () => {
return (
    <div>
        <ul>
        {students.map((student)=>{
            return(
                <>
              <li>{student.id}---{student.name}</li>
                </>
            )
        })}
        </ul>

    </div>
)
}
*/
export const Iteration2 = () => {
    return (
        <div>
        <table>
        <thead>
            <tr>
                <th>Id</th><th>Name</th>
            </tr>
        </thead>
        <tbody>
            {students.map((student)=>{
                var {id,name}=student
                return(
                    <>
                    {/* <tr key={student.id}>
                <td>{student.id}</td><td>{student.name}</td>
                  </tr> */}

                <tr key={id}>
                <td>{id}</td><td>{name}</td>
                </tr>
                    </>
                )
            })}
            </tbody>
            </table>
    
        </div>
    )
    }