import React from 'react'

export const OneProduct = ({item,cart,setCart}) => {
    var{id,name,price,image}=item;

    var addItemToCart=(item)=>{
        setCart([...cart,item]);
    }
    var removeItemFromCart=(item)=>{
        var balance=cart.filter((i)=>{
            return i.id!==item.id;

        })
        setCart(balance);
    }
  return (
    <div>
        <h1>{name}</h1>
        <h3><i>Rs.{price}</i></h3>
        <img src={image} alt="not found" width="200px"/>
        <button onClick={()=>addItemToCart(item)}>Add to Cart</button>
        <button onClick={()=>removeItemFromCart(item)}>Remove to Cart</button>
    </div>
  )
}
