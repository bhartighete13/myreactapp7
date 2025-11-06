import React from 'react'
import { Link } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

export const Main = () => {
  return (
  
    <div >
          <h3>Main Component</h3>
        <Link to="/" >Main</Link>
        <Link to="/home" >Home</Link>
        <Link to="/about" >About Us</Link>
        <Link to="/products" >Products</Link>
        <Link to="/login">Login</Link>
        <Link to="/allproducts">AllProducts</Link>
        <Link to="/cart">Cart</Link>
        <h1 style={{backgroundColor:"lightblue",width:"1000px" ,height:"250px",margin:"0px"}}> Main Component</h1>
        <Outlet/>
        </div>
  )
}
