import React from 'react'
import './RelatedProducts.css';
import data_product from '../Assests/data.js';
import Item from '../Item/Item';
 
const RelatedProducts = () => {
  return (
    <div className='relatedproducts'>
        <h1>Related Products</h1>
        <hr />
        <div className="relatedproducts-items">
            {data_product.map((item,i)=>{
                return <Item key={i} id={item.id} image={item.image} name={item.name} price={item.price}/>
            })}
        </div>
    </div>
  )
}

export default RelatedProducts