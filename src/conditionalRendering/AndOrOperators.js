import React from 'react'

export const AndOrOperators = () => {
  return (
    <div>

    <h1> if the left side data is valid ,left side dta is printed.if left side data is invalid
        it prints right side data
        this is called short circut</h1>
   {/* <h1>{"welcome"||"hello"}</h1>
    <h1>{""||"hello"}</h1>
    <h1>{0||"hello"}</h1>
    <h1>{1||"hello"}</h1>
    <h1>{false||"hello"}</h1> */}

<h1>if the left side data is valid ,right side data is printed.if left side data is invalid
        it prints left side data
        this is called short circut</h1>
    <h1>{"welcome"&&"hello"}</h1>
    <h1>{""&&"hello"}</h1>
    <h1>{0&&"hello"}</h1>
    <h1>{1&&"hello"}</h1>
    <h1>{false&&"hello"}</h1>

    </div>
  )
}

