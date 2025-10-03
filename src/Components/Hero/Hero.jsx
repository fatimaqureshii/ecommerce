import React from 'react'
import './Hero.css'
import model from '../Assests/model-img.png';

const Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-left">
          <h4>Explore, shop, <br />repeat again</h4>
          <p>Trendy outfits designed for comfort,  style, <br/> and confidence.</p>
          <button>Shop Now</button>
        </div>
        <div className="hero-right">
          <img src={model} alt="Model Image" />
        </div>

    </div>
  )
}

export default Hero