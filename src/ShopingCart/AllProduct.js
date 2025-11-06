import React from 'react'
import { ProductsInfo } from '../Routing2/ProductsInfo';
import { useState } from 'react';
import { OneProduct } from './OneProduct';
export const AllProduct = ({cart,setCart}) => {
    var[items,setItems]=useState(ProductsInfo);
  return (
    <div>
        {items.map((item)=>{
            return (<OneProduct item={item} cart={cart} setCart={setCart} />)
        })}
    </div>
  )
}
