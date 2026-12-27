import { Link } from 'react-router-dom';
import {
    FiMail,
    FiMapPin,
    FiPhone,
    FiInstagram,
    FiYoutube,
    FiFacebook,
    FiArrowUp,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import {
    WHATSAPP_NUMBER,
    PHONE_DISPLAY,
    PHONE_LINK,
    BUSINESS_EMAIL,
    BUSINESS_ADDRESS,
    MAP_LINK,
    INSTAGRAM_URL,
    YOUTUBE_URL,
    FACEBOOK_URL,
} from '../config';
import './Footer.css';

const socials = [
    { url: INSTAGRAM_URL, icon: <FiInstagram />, label: 'Instagram' },
    { url: YOUTUBE_URL, icon: <FiYoutube />, label: 'YouTube' },
    { url: FACEBOOK_URL, icon: <FiFacebook />, label: 'Facebook' },
].filter((s) => s.url);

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
                        <li><Link to="/booking">Booking</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4>Contact Info</h4>
                    <ul className="footer-contact">
                        <li>
                            <FiPhone />
                            <a href={PHONE_LINK}>{PHONE_DISPLAY}</a>
                        </li>
                        <li>
                            <FiMail />
                            <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
                        </li>
                        <li style={{ alignItems: 'flex-start' }}>
                            <FiMapPin style={{ flex: '0 0 auto', marginTop: 4 }} />
                            <a href={MAP_LINK} target="_blank" rel="noreferrer">
                                {BUSINESS_ADDRESS}
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4>Follow Us</h4>
                    <div className="social">
                        {socials.map((s) => (
                            <a
                                key={s.label}
                                href={s.url}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={s.label}
                            >
                                {s.icon}
                            </a>
                        ))}
                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}`}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="WhatsApp"
                        >
                            <FaWhatsapp />
                        </a>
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