
import { Link } from 'react-router-dom';

import {
  CalendarDays,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn
} from 'react-icons/fa';

import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <CalendarDays size={28} />
            <span>Eventify</span>
          </Link>

          <p>
            Discover, plan, and experience amazing events.
            Your next unforgettable experience starts here.
          </p>

          
<div className="footer-socials">

  <a
    href="https://facebook.com"
    target="_blank"
    rel="noreferrer"
    aria-label="Facebook"
  >
    <FaFacebookF size={20} />
  </a>

  <a
    href="https://instagram.com"
    target="_blank"
    rel="noreferrer"
    aria-label="Instagram"
  >
    <FaInstagram size={20} />
  </a>

  <a
    href="https://linkedin.com"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
  >
    <FaLinkedinIn size={20} />
  </a>

</div>

        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/about">About Us</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p>
            <Mail size={18} />
            info@eventify.com
          </p>

          <p>
            <Phone size={18} />
            +94 77 123 4567
          </p>

          <p>
            <MapPin size={18} />
            Sri Lanka
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Eventify. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
