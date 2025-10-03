import React, { useContext, useRef, useState } from "react";
import "./Navbar.css";
import logo from "./../Assests/logo.png";
import cart from "./../Assests/cart-icon.png";
import nav_dropdown from "./../Assests/nav_dropdown.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";

const Navbar = () => {
  const [menu, setMenu] = useState("shop");
  const {getTotalCartCount} = useContext(ShopContext);
  const menuRef = useRef();
  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle("nav-menu-toggle");
    e.target.classList.toggle('open');

  }
  return (
    <div className="navbar">
      <img className="nav-dropdown" onClick={dropdown_toggle} src={nav_dropdown} alt="Navigation Dropdown" />
      <div className="navbar-logo">
        <img src={logo} alt="Logo" />
        <p>Urbanza</p>
      </div>
      <ul ref={menuRef} className="nav-menu">
        <li onClick={()=>setMenu("shop")} > <Link to={'/'} style={{textDecoration: 'none'}} >Shop</Link>  {menu==="shop"?<hr/>:<></>}   </li>
        <li onClick={()=>setMenu("men")} > <Link to={'/men'} style={{textDecoration: 'none'}} >Men </Link> {menu==="men"?<hr/>:<></>} </li>
        <li onClick={()=>setMenu("women")} > <Link to={'/women'} style={{textDecoration: 'none'}} >Women</Link>  {menu==="women"?<hr/>:<></>} </li>
        <li onClick={()=>setMenu("kids")} > <Link to={'/kids'} style={{textDecoration: 'none'}} >Kids</Link>  {menu==="kids"?<hr/>:<></>} </li>
      </ul>
      <div className="nav-login-cart">
       <Link to={'/login'}><button className="login-btn">Login</button></Link>
       <Link to={'/cart'} ><img src={cart} alt="Cart Image" /></Link> 
        <div className="nav-cart-count">{getTotalCartCount()}</div>
      </div>
        
    </div>
  );
};

export default Navbar;
