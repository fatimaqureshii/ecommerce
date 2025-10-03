import React from 'react'
import Item from '../Item/Item'
import './NewArrivals.css'
import n_arrivals from '../Assests/new_arrivals'

const NewArrivals = () => {
  return (
    <div className='newarrivals'>
        <h1>New Arrivals</h1> 
        <hr/>
        <div className="new-item">
            {n_arrivals.map((item,i)=>{
              return  <Item key={i} item={item} id={item.id} image={item.image} name={item.name} price={item.price} />
            })}
          
        </div>
    </div>
  )
}

export default NewArrivals