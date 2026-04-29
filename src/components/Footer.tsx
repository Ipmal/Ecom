'use client';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <span className="footer-logo">Journal</span>
          <div className="footer-social">
            <a href="#" className="social-icon"><FaFacebookF /></a>
            <a href="#" className="social-icon"><FaInstagram /></a>
            <a href="#" className="social-icon"><FaXTwitter /></a>
            <a href="#" className="social-icon"><FaTiktok /></a>
            <a href="#" className="social-icon"><FaYoutube /></a>
          </div>
        </div>
        <div className="footer-grid">
          <div className="footer-col">
            <h3>About Us</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Blog</a></li>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms &amp; Conditions</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>My Account</h3>
            <ul>
              <li><a href="#">Login</a></li>
              <li><a href="#">Order History</a></li>
              <li><a href="#">Affiliates</a></li>
              <li><a href="#">Newsletter</a></li>
              <li><a href="#">Gift Certificate</a></li>
              <li><a href="#">Returns</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Customer Service</h3>
            <ul>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Store Locations</a></li>
              <li><a href="#">Our Brands</a></li>
              <li><a href="#">Site Map</a></li>
              <li><a href="#">Delivery Information</a></li>
              <li><a href="#">Unlimited Links</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Newsletter</h3>
            <p className="newsletter-text">Stay up to date with news and promotions by signing up for our newsletter</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter email" />
              <button><MdEmail /></button>
            </div>
            <label className="newsletter-check">
              <input type="checkbox" />
              I have read and agree to the <a href="#">Privacy Policy</a>
            </label>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>Copyright © 2024, Your Store. All Rights Reserved</p>
          <div className="payment-icons">
            <span className="payment-icon">VISA</span>
            <span className="payment-icon">MC</span>
            <span className="payment-icon">AMEX</span>
            <span className="payment-icon">DISC</span>
            <span className="payment-icon">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
