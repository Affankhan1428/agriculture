import React, { useState } from "react";
import "./Navbar.css";
import logo from "/Ag.png";
import { Link } from "react-router-dom";

import {
  FaTwitter,
  FaFacebookF,
  FaPinterestP,
  FaInstagram,
  FaSearch,
  FaShoppingCart,
} from "react-icons/fa";
import { PiPhoneCallLight } from "react-icons/pi";
import { TfiEmail } from "react-icons/tfi";
import { FaMapMarkerAlt } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ===== TOP BAR ===== */}
      <div className="topbar">
        <div className="topbar-left">
          <img src={logo} alt="logo" />
          <h2>Agrios</h2> 
        </div>

        <div className="topbar-center">
          <FaTwitter />
          <FaFacebookF />
          <FaPinterestP />
          <FaInstagram />
        </div>

        <div className="topbar-right">
          <div className="info">
            <PiPhoneCallLight />
            <div>
              <small>Call anytime</small>
              <p>+98 (000) - 9630</p>
            </div>
          </div>

          <div className="info">
            <TfiEmail />
            <div>
              <small>Send email</small>
              <p>ambed@agrios.com</p>
            </div>
          </div>

          <div className="info">
            <FaMapMarkerAlt />
            <div>
              <small>380 St Kilda Road</small>
              <p>Melbourne, Australia</p>
            </div>
          </div>
        </div>
      </div>

      {/* ===== MENU BAR ===== */}
      <div className="menubar">
        <ul className={open ? "menu active" : "menu"}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/news">News</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        <div className="menu-icons">
          <FaSearch />
          <FaShoppingCart />
          <span className="cart-count">0</span>

          {/* Three Dot Icon (Mobile) */}
          <BsThreeDotsVertical
            className="dots"
            onClick={() => setOpen(!open)}
          />
        </div>
      </div>
    </>
  );
}

export default Navbar;
