import React from 'react'
import { ProductsInfo } from './ProductsInfo'
import { SingleProduct } from './SingleProduct';
import { useState } from 'react';
import { Link } from 'react-router-dom';
export const Products = () => {
    var [items,setItems]=useState(ProductsInfo);
  return (
    <div style={{backgroundColor:"lightgray",width:"600px" ,height:"auto"}}>
        
        {items.map((item)=>{
            // return <SingleProduct item={item} />
            return (
                <div>
                <h1>{item.name}</h1>
                <Link to={`/products/${item.id}`}>Click Here for more Info .....</Link>
                </div>
            )
            
        })}

            </div>
  )
}
