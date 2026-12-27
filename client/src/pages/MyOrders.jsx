import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPackage, FiCheck, FiTruck } from 'react-icons/fi';
import API, { imageUrl } from '../api';
import { useAuth } from '../context/AuthContext';
import './Pages.css';
import './Cart.css';
import './MyOrders.css';
import './Tracking.css';

const steps = ['Pending', 'Verified', 'Shipped', 'Delivered'];

const statusText = {
    Pending: 'Waiting for payment verification',
    Verified: 'Payment verified, preparing your order',
    Shipped: 'Your order is on the way',
    Delivered: 'Delivered. Thank you for shopping with us!',
};

export default function MyOrders() {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;
        API.get('/orders/my')
            .then((res) => setOrders(res.data))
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
                <h1>My Orders</h1>
                <p>Track your orders and payment status</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    <div className="my-tabs">
                        <Link to="/my-orders" className="my-tab active">
                            My Orders
                        </Link>
                        <Link to="/my-bookings" className="my-tab">
                            My Bookings
                        </Link>
                    </div>

                    {loading ? (
                        <p className="empty-text">Loading your orders...</p>
                    ) : orders.length === 0 ? (
                        <div className="empty-box">
                            <FiPackage />
                            <h3>No orders yet</h3>
                            <p>Your orders will show up here once you place one.</p>
                            <Link to="/products" className="btn btn-primary">
                                Browse Products
                            </Link>
                        </div>
                    ) : (
                        orders.map((o, idx) => {
                            const current = steps.indexOf(o.status);
                            const hasTracking = o.courier || o.trackingId || o.trackingUrl;
                            const safeLink = o.trackingUrl && /^https?:\/\//i.test(o.trackingUrl);

                            return (
                                <motion.div
                                    key={o._id}
                                    className="order-card"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: Math.min(idx, 6) * 0.06 }}
                                >
                                    <div className="order-top">
                                        <div>
                                            <strong>Order {o._id.slice(-6).toUpperCase()}</strong>
                                            <small>{new Date(o.createdAt).toLocaleDateString()}</small>
                                        </div>
                                        <span className={`status-pill ${o.status}`}>{o.status}</span>
                                    </div>

                                    <p className="order-status-text">{statusText[o.status]}</p>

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

                                    {hasTracking && (
                                        <div className="track-box">
                                            <FiTruck />
                                            <div className="track-info">
                                                <strong>{o.courier || 'Courier'}</strong>
                                                {o.trackingId && <span>Tracking ID: {o.trackingId}</span>}
                                            </div>
                                            {safeLink && (
                                                <a
                                                    className="btn btn-outline track-link"
                                                    href={o.trackingUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    Track package
                                                </a>
                                            )}
                                        </div>
                                    )}

                                    {o.timeline && o.timeline.length > 0 && (
                                        <div className="timeline">
                                            {[...o.timeline].reverse().map((t, i) => (
                                                <div className="tl-item" key={i}>
                                                    <span className="tl-dot" />
                                                    <div>
                                                        <strong>{t.status}</strong>
                                                        <small>{new Date(t.at).toLocaleString()}</small>
                                                        {t.note && <p>{t.note}</p>}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {o.products.map((p, i) => (
                                        <div className="order-item" key={i}>
                                            {p.product?.image ? (
                                                <img src={imageUrl(p.product.image)} alt="" />
                                            ) : (
                                                <div className="order-item-blank" />
                                            )}
                                            <div className="order-item-info">
                                                <span>{p.product?.name || 'Item no longer available'}</span>
                                                <small>
                                                    ₹{p.price} x {p.quantity}
                                                </small>
                                            </div>
                                            <strong>₹{p.price * p.quantity}</strong>
                                        </div>
                                    ))}

                                    <div className="order-total">
                                        Total: <strong>₹{o.totalAmount}</strong>
                                    </div>
                                </motion.div>
                            );
                        })
                    )}
                </div>
            </section>
        </>
    );
}