import { Link } from 'react-router-dom';
import { FiMail, FiMapPin, FiPhone, FiInstagram, FiYoutube, FiFacebook, FiArrowUp } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <h3 className="footer-logo">
                        <span>S</span>MILE <em>Designer</em>
                    </h3>
                    <p>Designing Creativity, One Smile at a Time</p>
                </div>

                <div>
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/products">Products</Link></li>
                        <li><Link to="/courses">Courses</Link></li>
                        <li><Link to="/works">Completed Works</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4>Contact Info</h4>
                    <ul className="footer-contact">
                        <li><FiPhone /> +91 89038 45675</li>
                        <li><FiMail /> smiledesigner@gmail.com</li>
                        <li><FiMapPin /> Tamil Nadu, India</li>
                    </ul>
                </div>

                <div>
                    <h4>Follow Us</h4>
                    <div className="social">
                        <a href="#" aria-label="Instagram"><FiInstagram /></a>
                        <a href="#" aria-label="YouTube"><FiYoutube /></a>
                        <a href="#" aria-label="Facebook"><FiFacebook /></a>
                        <a href="#" aria-label="WhatsApp"><FaWhatsapp /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom container">
                <p>© 2026 Smile Designer. All rights reserved.</p>
                <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    Back to Top <FiArrowUp />
                </button>
            </div>
        </footer>
    );
}