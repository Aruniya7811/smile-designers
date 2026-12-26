import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import API from '../api';

const sources = [
    { key: 'products', label: 'Products', url: '/products' },
    { key: 'courses', label: 'Courses', url: '/courses' },
    { key: 'works', label: 'Completed Works', url: '/works' },
    { key: 'orders', label: 'Orders', url: '/orders' },
    { key: 'bookings', label: 'Bookings', url: '/bookings' },
    { key: 'contact', label: 'Messages', url: '/contact' },
    { key: 'users', label: 'Registered Users', url: '/auth/users' },
];

export default function Dashboard() {
    const [data, setData] = useState(null);

    useEffect(() => {
        Promise.allSettled(sources.map((s) => API.get(s.url))).then((results) => {
            const d = {};
            results.forEach((r, i) => {
                d[sources[i].key] = r.status === 'fulfilled' ? r.value.data : [];
            });
            setData(d);
        });
    }, []);

    if (!data) return <p className="empty-text">Loading dashboard...</p>;

    const pendingOrders = data.orders.filter((o) => o.status === 'Pending').length;
    const pendingBookings = data.bookings.filter((b) => b.status === 'Pending').length;

    const cards = [
        ...sources.map((s) => ({ label: s.label, value: data[s.key].length })),
        { label: 'Pending Orders', value: pendingOrders, highlight: true },
        { label: 'Pending Bookings', value: pendingBookings, highlight: true },
    ];

    return (
        <div>
            <div className="admin-head">
                <h2>Dashboard</h2>
            </div>
            <div className="stat-grid">
                {cards.map((c, i) => (
                    <motion.div
                        key={c.label}
                        className={c.highlight ? 'stat-card highlight' : 'stat-card'}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.06 }}
                    >
                        <span className="stat-value">{c.value}</span>
                        <span className="stat-label">{c.label}</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}