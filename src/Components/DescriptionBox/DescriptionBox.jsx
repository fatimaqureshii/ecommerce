import React from "react";
import "./DescriptionBox.css";

const DescriptionBox = () => {
  return (
    <div className="descriptionbox">
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-navbox">Description</div>
        <div className="descriptionbox-navbox fade">Reviews(20)</div>
      </div>
      <div className="descriptionbox-content">
        <p>
          Classic Men’s Casual Shirt Upgrade your wardrobe with this versatile
          men’s casual shirt, designed for both comfort and style. Crafted from
          premium cotton blend fabric, it feels soft on the skin while keeping
          you cool throughout the day. The tailored fit gives a sharp, modern
          look that works perfectly for office wear, casual outings, or weekend
          get-togethers.
          <br />
          <span>Material:</span>  100% breathable cotton blend <br />
          <span>Fit:</span> Slim/Regular <br />
          <span>Design:</span> Button-down front with full sleeves <br />
          <span>Style:</span> Easy to pair with jeans, chinos, or trousers <br />
          <span>Care:</span> Machine washable, wrinkle-resistant <br />
          Whether you’re dressing up for a meeting or keeping it casual, this
          shirt is a wardrobe essential every man needs.
        </p>
      </div>
    </div>
  );
};

export default DescriptionBox;
