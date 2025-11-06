import React from 'react'
import { useParams } from 'react-router-dom'
import { ProductsInfo } from './ProductsInfo';
import { Link } from 'react-router-dom';

export const SingleProduct = () => {

var {productId}=useParams();
var item= ProductsInfo.find((product)=>{
  return product.id===parseInt(productId);
})
  if (!item) {
  return (
    <div>
    <h2>Product Not Found</h2>
    <Link to="/products">Back to Products</Link>
  </div>
  );
}
//  const {id,name,price,image}=item;
  return (
    <div       style={{width:"500px" ,height:"300px", backgroundColor:"lightblue"}}>

    <h3>ID:{item.id}</h3>
    <h3>Name:{item.name}</h3>
    <h3>Price:{item.price}</h3>
    <img style={{width:"200px",height:"150px"}}
    src={item.image} alt="not found"/>
    <Link to="/products">Go To Products</Link>
</div>
  )
}
