import { FaTwitter, FaInstagram, FaGithub, FaWhatsapp, FaTelegram } from "react-icons/fa";
import { IoMail, IoCall } from "react-icons/io5";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h2 className="footer-heading">About Us</h2>
          <ul>
            <li><a href="/about#story">Our Story</a></li>
            <li><a href="/about#mission">Mission</a></li>
            <li><a href="/about#career">Careers</a></li>
            <li><a href="/about#tos">Terms of Service</a></li>
            <li><a href="/about#privacy">Privacy Policy</a></li>
            <li><Link to={"/admin"}>Admin</Link></li>
          </ul>
        </div>
        <div className="footer-column">
          <h2 className="footer-heading">Customer Service</h2>
          <ul>
            <li><a href="/services">Contact Us</a></li>
            <li><a href="/services">FAQs</a></li>
            <li><a href="/services">Shipping Information</a></li>
            <li><a href="/services">Returns & Exchanges</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h2 className="footer-heading">Connect With Us</h2>
          <ul className="social-icons">
            <li><a href="tel:+2349083575587" aria-label="Call us"><IoCall aria-hidden="true"/></a></li>
            <li><a href="mailto:astro8va@gmail.com" aria-label="Email us"><IoMail aria-hidden="true"/></a></li>
            <li><a href="https://t.me/OpeyemiM1" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><FaTelegram aria-hidden="true"/></a></li>
            <li><a href="#" aria-label="Twitter"><FaTwitter aria-hidden="true"/></a></li>
            <li><a href="https://www.instagram.com/blank_intro/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram aria-hidden="true"/></a></li>
            <li><a href="https://github.com/sanni1244" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub aria-hidden="true"/></a></li>
            <li><a href="https://wa.link/nzt6fb" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><FaWhatsapp aria-hidden="true"/></a></li>             
          </ul> 
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Buyverse. All Rights Reserved.</p>
      </div>
    </footer> 
  );
}

export default Footer;
