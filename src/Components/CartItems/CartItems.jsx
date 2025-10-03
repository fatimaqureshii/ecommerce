import React, { useContext } from 'react'
import "./CartItems.css"
import { ShopContext } from '../../Context/ShopContext';
import remove_icon from "../Assests/cart_cross_icon.png"

const CartItems = () => {
    const {all_product, cartItems, removeFromCart, getTotalCartAmount} = useContext(ShopContext);

  return (
    <div className='cartitems'>
        <div className="cartitems-formatmain">
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
        </div>
<hr />
{all_product.map((item)=>{
    if(cartItems[item.id] > 0){
        return <div>
                    <div className="cartitems-format">
                    <img src={item.image} alt={item.name} className='carticon-product-icon'/>
                    <p>{item.name}</p>
                    <p>{item.price} </p>
                    <button className='cartitems-quantity'>{cartItems[item.id]} </button>
                    <p>Rs. {item.price * cartItems[item.id]} </p>
                    <img  src={remove_icon} alt="" className='carticon-remove-icon' onClick={()=> removeFromCart(item.id)}/>
                </div>
                <hr />
                </div>
    }
    return null;
    })}
    <div className="cartitems-down">
        <div className="cartitems-total">
            <h1>Total</h1>
            <div>
                <div className="cartitems-totalitems">
                    <p>Subtotal</p>
                    <p>Rs.{getTotalCartAmount()} </p>
                </div>
                <hr />
                <div className="cartitems-totalitems">
                    <p>Shipping</p>
                    <p>Free</p>
                </div>
                <div className="cartitems-totalitems">
                    <h3>Total</h3>
                    <h2>Rs.{getTotalCartAmount()} </h2>
                </div>
            </div>
            <button>Proceed to Checkout</button>
        </div>
        <div className="cartitems-promocode">
            <p>If you have a promo code, enter here:</p>
            <div className='cartitems-promobox'>
            <input type="text" placeholder='Promo Code' />
            <button>Submit</button>
            </div>
        </div>
    </div>
</div>
  )
}

export default CartItems