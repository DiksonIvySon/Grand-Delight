import React from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import restaurant from './assets/restaurant.jpg';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Logo />
          <div className="footer-img">
            <img src={restaurant} alt="Grand Delight restaurant" loading="lazy" />
          </div>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/menu">Menu</NavLink></li>
            <li><NavLink to="/drinksPage">Drinks</NavLink></li>
            <li><NavLink to="/bookingPage">Reservation</NavLink></li>
            <li><NavLink to="/login">Login</NavLink></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact Us</h4>
          <ul>
            <li>
              <a href="https://maps.google.com/?q=The+Leonardo+Sandton+Johannesburg" target="_blank" rel="noreferrer">
                The Leonardo, Sandton, JHB
              </a>
            </li>
            <li><a href="tel:+27764765765">+27 (764) 765 7654</a></li>
            <li><a href="mailto:info@granddelight.co.za">info@granddelight.co.za</a></li>
          </ul>
          <div className="footer-hours">
            <h4>Hours</h4>
            <ul>
              <li><span>Mon – Thu: 16:00 – 22:00</span></li>
              <li><span>Fri – Sun: 12:00 – 23:00</span></li>
            </ul>
          </div>
        </div>
        <div className="footer-col">
          <h4>Developer</h4>
          <ul>
            <li><a target="_blank" rel="noreferrer" href="https://diksonivyson.github.io/My_Portfolio/">Portfolio</a></li>
            <li><a target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/dikson-manganye-a8b773213/">LinkedIn</a></li>
            <li><a target="_blank" rel="noreferrer" href="https://github.com/DiksonIvySon">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <hr className="footer-hr" />
        <p>&copy; 2024 Dikson Thabo Manganye &nbsp;&mdash;&nbsp; Grand Delight Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
