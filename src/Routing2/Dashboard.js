import React from 'react'

export const Dashboard = ({user}) => {
  return (
    <div>
        <h1>Welcome to Dashboard</h1>
        <h3>Name:{user.fname}</h3>
        <h3>Email:{user.mail}</h3>
    </div>
  )
}
