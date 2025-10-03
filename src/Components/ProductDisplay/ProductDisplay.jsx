import React, { useContext } from "react";
import "./ProductDisplay.css";
import star_icon from "../Assests/star_icon.png";
import star_dull_icon from "../Assests/star_dull_icon.png";
import { ShopContext } from "../../Context/ShopContext";

const ProductDisplay = (props) => {
  const { product } = props;
  const {addToCart} = useContext(ShopContext);

  return (
    <div className="productdisplay">
      <div className="productdisplay-left">
        <div className="productdisplay-imglist">
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
          <img src={product.image} alt="" />
        </div>
        <div className="productdisplay-image">
          <img
            src={product.image}
            alt={product.name}
            className="productdisplay-mainimage"
          />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-stars">
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_icon} alt="" />
          <img src={star_dull_icon} alt="" />
          <p>(20 Reviews)</p>
        </div>
        <div className="productdisplay-right-price">
          <h3>Rs. {product.price}</h3>
        </div>
        <div className="productdisplay-right-description">
          <p>A caual wear shirt with close-fitting and a round neckline with short sleeves, worn as a party wear or in daily life</p>
        </div>
        <div className="productdisplay-right-size">
          <h3>Select Your Size:</h3>
          <div className="productdisplay-right-sizeoptions">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>
        <button onClick={()=> addToCart(product.id)}>Add to Cart</button>
        <p className="productdisplay-right-category">
          {" "}
          <span>Category:</span> {product.category}{" "}
        </p>
        <p className="productdisplay-right-category">
          {" "}
          <span>Tags: </span>Modern, Latest{" "}
        </p>
      </div>
    </div>
  );
};

export default ProductDisplay;
