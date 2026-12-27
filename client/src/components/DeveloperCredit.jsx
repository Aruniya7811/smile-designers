import { FaWhatsapp } from 'react-icons/fa';
import { FiCode, FiCreditCard, FiPhone, FiGlobe } from 'react-icons/fi';
import {
    DEVELOPER_NAME,
    DEVELOPER_PRICE,
    DEVELOPER_WEBSITE,
    developerPhoneText,
    developerPhoneLink,
    developerWhatsappLink,
    hasDeveloperWebsite,
    developerWebsiteLabel,
} from '../developer';
import './DeveloperCredit.css';

export default function DeveloperCredit({ variant = 'strip' }) {
    const hasContact = developerPhoneText || hasDeveloperWebsite;

    if (variant === 'card') {
        return (
            <section className="dev-section">
                <div className="container">
                    <div className="dev-card">
                        <span className="dev-icon">
                            <FiCode />
                        </span>

                        <div className="dev-text">
                            <h3>Need a website like this?</h3>
                            <p>
                                This website was designed & developed by <strong>{DEVELOPER_NAME}</strong>.
                                Websites for your business starting from{' '}
                                <span className="price-chip">₹{DEVELOPER_PRICE}</span>
                            </p>

                            {hasContact && (
                                <p className="dev-contact">
                                    {developerPhoneText && (
                                        <a href={developerPhoneLink}>
                                            <FiPhone /> {developerPhoneText}
                                        </a>
                                    )}
                                    {hasDeveloperWebsite && (
                                        <a href={DEVELOPER_WEBSITE} target="_blank" rel="noreferrer">
                                            <FiGlobe /> {developerWebsiteLabel}
                                        </a>
                                    )}
                                </p>
                            )}
                        </div>

                        {developerWhatsappLink && (
                            <a
                                className="btn btn-primary"
                                href={developerWhatsappLink}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaWhatsapp /> WhatsApp
                            </a>
                        )}
                    </div>
                </div>
            </section>
        );
    }

    return (
        <div className="credit-strip">
            <div className="container credit-inner">
                <p className="credit-line">
                    <FiCreditCard /> Online payment only (UPI). Cash on Delivery is not available.
                </p>

                <p className="credit-line">
                    <FiCode /> Website designed & developed by <strong>{DEVELOPER_NAME}</strong>
                    <span className="credit-dot">•</span>
                    Need a website? Starting from <strong>₹{DEVELOPER_PRICE}</strong>
                </p>

                {(hasContact || developerWhatsappLink) && (
                    <p className="credit-line">
                        {developerPhoneText && (
                            <a className="credit-contact" href={developerPhoneLink}>
                                <FiPhone /> {developerPhoneText}
                            </a>
                        )}
                        {developerWhatsappLink && (
                            <a
                                className="credit-link"
                                href={developerWhatsappLink}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FaWhatsapp /> WhatsApp
                            </a>
                        )}
                        {hasDeveloperWebsite && (
                            <a
                                className="credit-contact"
                                href={DEVELOPER_WEBSITE}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <FiGlobe /> {developerWebsiteLabel}
                            </a>
                        )}
                    </p>
                )}
            </div>
        </div>
    );
}