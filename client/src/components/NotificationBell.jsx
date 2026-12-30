import { Link } from 'react-router-dom';
import { FiBell } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import './Notifications.css';

export default function NotificationBell() {
    const { user } = useAuth();
    const { unread } = useNotifications();

    if (!user) return null;

    return (
        <Link to="/notifications" className="icon-btn" aria-label="Notifications">
            <FiBell />
            {unread > 0 && <span className="nb-badge">{unread > 9 ? '9+' : unread}</span>}
        </Link>
    );
}