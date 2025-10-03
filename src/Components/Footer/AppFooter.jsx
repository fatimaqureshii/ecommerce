import React from "react";
import "./AppFooter.css";
import footer_logo from "../Assests/logo.png";
import instagram from "../Assests/instagram_icon.png";
import pinterest from "../Assests/pinterest_icon.png";
import whatsapp from "../Assests/whatsapp_icon.png";
const AppFooter = () => {
  return (
    <div className="footer">
      <div className="footer-logo">
        <img src={footer_logo} alt="Footer logo" />
        <p>Urbanza</p>
      </div>
      <ul className="footer-links">
        <li>Products</li>
        <li>Men</li>
        <li>Women</li>
        <li>Kids</li>
        <li>Contact</li>
        <li>About</li>
      </ul>
      <div className="footer-social-icons">
        <div className="social-icons-container">
          <img src={instagram} alt="Instagram Icon" />
        </div>
        <div className="social-icons-container">
          <img src={pinterest} alt="pinterest Icon" />
        </div>
        <div className="social-icons-container">
          <img src={whatsapp} alt="Whatsapp Icon" />
        </div>
      </div>
      <div className="copyright">
        <hr />
        <p>Copyright @ 2025 - All rights reserved</p>
      </div>
    </div>
  );
};

export default AppFooter;
