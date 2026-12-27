import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCheck } from 'react-icons/fi';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import './Pages.css';
import './Cart.css';
import './MyOrders.css';
import './Tracking.css';

const steps = ['Pending', 'Verified', 'Confirmed'];

const statusText = {
    Pending: 'Waiting for payment verification',
    Verified: 'Payment verified. We will confirm your seat shortly',
    Confirmed: 'Your seat is confirmed. See you in class!',
};

export default function MyBookings() {
    const { user } = useAuth();
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        API.get('/bookings/my')
            .then((res) => setBookings(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [user]);

    if (!user) return <Navigate to="/login" replace />;

    return (
        <>
            <motion.section
                className="page-hero"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>My Bookings</h1>
                <p>Track your class registrations</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    <div className="my-tabs">
                        <Link to="/my-orders" className="my-tab">
                            My Orders
                        </Link>
                        <Link to="/my-bookings" className="my-tab active">
                            My Bookings
                        </Link>
                    </div>

                    <p className="my-hint">
                        Login panni register panna classes mattum inga therium.
                    </p>

                    {loading ? (
                        <p className="empty-text">Loading your bookings...</p>
                    ) : bookings.length === 0 ? (
                        <div className="empty-box">
                            <FiBookOpen />
                            <h3>No bookings yet</h3>
                            <p>Your class registrations will show up here.</p>
                            <Link to="/courses" className="btn btn-primary">
                                Browse Courses
                            </Link>
                        </div>
                    ) : (
                        bookings.map((b, idx) => {
                            const current = steps.indexOf(b.status);
                            return (
                                <motion.div
                                    key={b._id}
                                    className="order-card"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: Math.min(idx, 6) * 0.06 }}
                                >
                                    <div className="order-top">
                                        <div>
                                            <strong>{b.course?.name || 'Course'}</strong>
                                            <small>
                                                Booking {b._id.slice(-6).toUpperCase()} •{' '}
                                                {new Date(b.createdAt).toLocaleDateString()}
                                            </small>
                                        </div>
                                        <span className={`status-pill ${b.status}`}>{b.status}</span>
                                    </div>

                                    <p className="order-status-text">{statusText[b.status]}</p>

                                    <div className="tracker">
                                        {steps.map((s, i) => (
                                            <div
                                                key={s}
                                                className={
                                                    i < current
                                                        ? 'track-step done'
                                                        : i === current
                                                            ? 'track-step current'
                                                            : 'track-step'
                                                }
                                            >
                                                <span className="track-dot">
                                                    {i <= current ? <FiCheck /> : i + 1}
                                                </span>
                                                {s}
                                            </div>
                                        ))}
                                    </div>

                                    <div className="booking-meta">
                                        {b.course?.duration && <span>Duration: {b.course.duration}</span>}
                                        {b.course?.mode && <span>Mode: {b.course.mode}</span>}
                                        {b.course?.fee && <span>Fee: ₹{b.course.fee}</span>}
                                        {b.preferredDate && <span>Preferred start: {b.preferredDate}</span>}
                                        {b.course?.batchInfo && <span>{b.course.batchInfo}</span>}
                                    </div>

                                    {b.note && (
                                        <div className="booking-note">
                                            <strong>Message from Smile Designer:</strong>
                                            <br />
                                            {b.note}
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })
                    )}
                </div>
            </section>
        </>
    );
}