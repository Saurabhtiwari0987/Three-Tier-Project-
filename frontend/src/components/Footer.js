import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-glow"></div>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-icon">{'</>'}</span>
              <span>Code<span style={{background:'var(--gradient)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>kerdos</span></span>
            </div>
            <p className="footer-tagline">Level up your tech career with industry-relevant courses on Cloud, DevOps, DSA, and AI.</p>
            <div className="social-links">
              {['LinkedIn', 'Twitter', 'YouTube', 'GitHub'].map(s => (
                <a key={s} href="#" className="social-link">{s[0]}</a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Courses</h4>
            <ul>
              <li><Link to="/courses?category=cloud">AWS Cloud</Link></li>
              <li><Link to="/courses?category=cloud">Multi Cloud</Link></li>
              <li><Link to="/courses?category=devops">DevOps</Link></li>
              <li><Link to="/courses?category=dsa">DSA</Link></li>
              <li><Link to="/courses?category=system-design">System Design</Link></li>
              <li><Link to="/courses?category=ai">Agentic AI</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Service</Link></li>
              <li><Link to="/refund">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Codekerdos. All rights reserved.</p>
          <p>Built with ❤️ for developers worldwide</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
