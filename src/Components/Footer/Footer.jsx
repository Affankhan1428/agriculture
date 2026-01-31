import React from "react";
import "./Footer.css";
import {
  FaTwitter,
  FaFacebookF,
  FaPinterestP,
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
     
        <div className="footer-box">
          <div className="logo">
            <span className="leaf">🌿</span>
            <h2>Agrios</h2>
          </div>
          <p> 
            There are many variations of passages of lorem ipsum available,
            but the majority suffered.
          </p>

          <div className="social">
            <FaTwitter />
            <FaFacebookF />
            <FaPinterestP />
            <FaInstagram />
          </div>
        </div>

        
        <div className="footer-box">
          <h3>Explore</h3>
          <ul>
            <li>About</li>
            <li>Services</li>
            <li>Our Projects</li>
            <li>Meet the Farmers</li>
            <li>Latest News</li>
            <li>Contact</li>
          </ul>
        </div>

     
        <div className="footer-box">
          <h3>News</h3>
          <div className="news-item">
            <p>Bringing Food Production Back To Cities</p>
            <span>July 5, 2022</span>
          </div>
          <div className="news-item">
            <p>The Future of Farming, Smart Irrigation Solutions</p>
            <span>July 5, 2022</span>
          </div>
        </div>

       
        <div className="footer-box">
          <h3>Contact</h3>
          <div className="contact">
            <p><FaPhoneAlt /> 666 888 0000</p>
            <p><FaEnvelope /> needhelp@company.com</p>
            <p>
              <FaMapMarkerAlt />
              80 broklyn golden street line New York, USA
            </p>
          </div>

          <div className="subscribe">
            <input type="email" placeholder="Your Email Address" />
            <button>
              <FaPaperPlane />
            </button>
          </div>
        </div>
      </div>

  
      <div className="footer-bottom">
        <p>© All Copyright 2024 by shawonetc Themes</p>
        <div className="links">
          <span>Terms of Use</span>
          <span>|</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
