import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiSend } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import API from '../api';
import {
    WHATSAPP_NUMBER,
    PHONE_DISPLAY,
    PHONE_LINK,
    BUSINESS_EMAIL,
    BUSINESS_ADDRESS,
    MAP_LINK,
} from '../config';
import './Pages.css';
import './Cart.css';
import './Auth.css';
import './Contact.css';

const emptyForm = { name: '', email: '', phone: '', message: '' };

const infoCards = [
    { icon: <FiPhone />, title: 'Phone', text: PHONE_DISPLAY, href: PHONE_LINK },
    {
        icon: <FiMail />,
        title: 'Email',
        text: BUSINESS_EMAIL,
        href: `mailto:${BUSINESS_EMAIL}`,
    },
    {
        icon: <FiMapPin />,
        title: 'Visit Us',
        text: BUSINESS_ADDRESS,
        href: MAP_LINK,
        external: true,
    },
];

export default function Contact() {
    const [form, setForm] = useState(emptyForm);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess(false);
        setLoading(true);
        try {
            await API.post('/contact', form);
            setSuccess(true);
            setForm(emptyForm);
        } catch (err) {
            setError(err.response?.data?.message || 'Could not send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <motion.section
                className="page-hero"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>Contact Us</h1>
                <p>Have a question or a custom design in mind? We would love to hear from you</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    <div className="contact-layout">
                        <div>
                            {infoCards.map((c, i) => (
                                <motion.a
                                    key={c.title}
                                    className="info-card"
                                    href={c.href}
                                    target={c.external ? '_blank' : undefined}
                                    rel={c.external ? 'noreferrer' : undefined}
                                    initial={{ opacity: 0, x: -40 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.5, delay: i * 0.12 }}
                                >
                                    <span className="info-icon">{c.icon}</span>
                                    <div>
                                        <h4>{c.title}</h4>
                                        <p>{c.text}</p>
                                    </div>
                                </motion.a>
                            ))}

                            <motion.a
                                className="btn btn-primary btn-block"
                                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                                    'Hi, I would like to know more about your classes and products.'
                                )}`}
                                target="_blank"
                                rel="noreferrer"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                            >
                                <FaWhatsapp /> Chat on WhatsApp
                            </motion.a>

                            <div className="contact-note">
                                <strong>Custom designs:</strong> Tell us your idea in the message box and we will create it as per your imagination.
                            </div>
                        </div>

                        <motion.form
                            className="form-card"
                            onSubmit={handleSubmit}
                            initial={{ opacity: 0, x: 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h3>Send us a Message</h3>

                            {error && <div className="auth-error">{error}</div>}
                            {success && (
                                <div className="contact-success">
                                    <p>Thank you! Your message has been sent. We will get back to you soon.</p>
                                    <p>நன்றி! உங்கள் செய்தி அனுப்பப்பட்டது. விரைவில் உங்களைத் தொடர்பு கொள்வோம்.</p>
                                </div>
                            )}

                            <label className="form-label">Your name</label>
                            <input
                                className="form-input"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />

                            <label className="form-label">Email</label>
                            <input
                                className="form-input"
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />

                            <label className="form-label">Phone number</label>
                            <input
                                className="form-input"
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                            />

                            <label className="form-label">Message</label>
                            <textarea
                                className="form-textarea"
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                required
                            />

                            <button className="btn btn-primary btn-block" disabled={loading}>
                                <FiSend /> {loading ? 'Sending...' : 'Send Message'}
                            </button>
                        </motion.form>
                    </div>
                </div>
            </section>
        </>
    );
}