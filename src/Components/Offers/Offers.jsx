import React from 'react'
import './Offers.css'
import offer_img from '../Assests/model3.png'

const Offers = () => {
  return (
    <div className='offers'>
        <div className="offers-left">
            <h2>Exclusive Offers For You</h2>
            <p>ONLY ON BEST SELLERS</p>
            <button type='button'>Buy Now</button>
        </div>
        <div className="offers-right">
            <img src={offer_img} alt="Model Image" />
        </div>
    </div>
  )
}

export default Offers