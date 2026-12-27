import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import './AnnouncementBar.css';

const MESSAGE =
    'Aari work & blouse classes  •  Handmade craft products  •  Custom designs on request';

export default function AnnouncementBar() {
    const { pathname } = useLocation();
    const [hidden, setHidden] = useState(() => {
        try {
            return sessionStorage.getItem('hideAnnouncement') === '1';
        } catch {
            return false;
        }
    });

    if (hidden || pathname.startsWith('/admin')) return null;

    const close = () => {
        try {
            sessionStorage.setItem('hideAnnouncement', '1');
        } catch {
            // ignore
        }
        setHidden(true);
    };

    return (
        <div className="announce">
            <Link to="/courses">{MESSAGE}</Link>
            <button onClick={close} aria-label="Close announcement">
                <FiX />
            </button>
        </div>
    );
}