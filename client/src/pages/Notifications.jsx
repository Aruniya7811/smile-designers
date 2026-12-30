import { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBell, FiPackage, FiBookOpen } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import './Pages.css';
import './Cart.css';
import '../components/Notifications.css';

const timeAgo = (date) => {
    const diff = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
    if (diff < 604800) return `${Math.floor(diff / 86400)} days ago`;
    return new Date(date).toLocaleDateString();
};

export default function Notifications() {
    const { user } = useAuth();
    const { items, unread, loaded, refresh, markRead, markAllRead } = useNotifications();
    const navigate = useNavigate();

    useEffect(() => {
        refresh();
    }, [refresh]);

    if (!user) return <Navigate to="/login" replace />;

    const open = (n) => {
        markRead(n._id);
        navigate(n.link || '/my-orders');
    };

    return (
        <>
            <motion.section
                className="page-hero"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>Notifications</h1>
                <p>Updates on your orders and class bookings</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    {!loaded ? (
                        <p className="empty-text">Loading notifications...</p>
                    ) : items.length === 0 ? (
                        <div className="empty-box">
                            <FiBell />
                            <h3>No notifications yet</h3>
                            <p>Order and booking updates will show up here.</p>
                        </div>
                    ) : (
                        <div className="nt-list">
                            <div className="nt-head">
                                <span>{unread > 0 ? `${unread} unread` : 'All caught up'}</span>
                                {unread > 0 && (
                                    <button className="btn btn-outline" onClick={markAllRead}>
                                        Mark all as read
                                    </button>
                                )}
                            </div>

                            {items.map((n, i) => (
                                <motion.button
                                    key={n._id}
                                    className={n.read ? 'nt-item' : 'nt-item unread'}
                                    onClick={() => open(n)}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.04 }}
                                >
                                    <span className="nt-icon">
                                        {n.type === 'booking' ? <FiBookOpen /> : <FiPackage />}
                                    </span>
                                    <span className="nt-body">
                                        <strong>{n.title}</strong>
                                        <p>{n.message}</p>
                                        <span className="nt-time">{timeAgo(n.createdAt)}</span>
                                    </span>
                                    {!n.read && <span className="nt-dot" />}
                                </motion.button>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}