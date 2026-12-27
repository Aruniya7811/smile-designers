import { useLocation } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { WHATSAPP_NUMBER } from '../config';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
    const { pathname } = useLocation();
    if (pathname.startsWith('/admin')) return null;

    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        'Hi Smile Designer, I would like to know more about your classes and products.'
    )}`;

    return (
        <a
            className="wa-float"
            href={link}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
        >
            <FaWhatsapp />
            <span className="wa-label">Chat with us</span>
        </a>
    );
}