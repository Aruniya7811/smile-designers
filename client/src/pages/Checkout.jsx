import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiUpload } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import API from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { WHATSAPP_NUMBER, UPI_ID, BUSINESS_NAME } from '../config';
import './Pages.css';
import './Cart.css';

export default function Checkout() {
    const { items, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const [form, setForm] = useState({
        customerName: user?.name || '',
        phone: '',
        address: '',
    });
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [placed, setPlaced] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFile = (e) => {
        const f = e.target.files[0];
        if (f) {
            setFile(f);
            setPreview(URL.createObjectURL(f));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!file) {
            return setError('Please upload your payment screenshot.');
        }

        const fd = new FormData();
        fd.append('customerName', form.customerName);
        fd.append('phone', form.phone);
        fd.append('address', form.address);
        fd.append('totalAmount', cartTotal);
        fd.append(
            'products',
            JSON.stringify(
                items.map((i) => ({ product: i._id, quantity: i.quantity, price: i.price }))
            )
        );
        fd.append('paymentScreenshot', file);

        setLoading(true);
        try {
            const { data } = await API.post('/orders', fd);
            setPlaced({
                id: data._id,
                total: cartTotal,
                items: items.map((i) => ({ name: i.name, quantity: i.quantity, price: i.price })),
                name: form.customerName,
                phone: form.phone,
                address: form.address,
            });
            clearCart();
        } catch (err) {
            setError(err.response?.data?.message || 'Could not place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const whatsappLink = () => {
        const lines = [
            `Hi ${BUSINESS_NAME}, I placed an order.`,
            `Order ID: ${placed.id.slice(-6).toUpperCase()}`,
            '',
            ...placed.items.map((i) => `${i.name} x ${i.quantity} = Rs.${i.price * i.quantity}`),
            '',
            `Total: Rs.${placed.total}`,
            `Name: ${placed.name}`,
            `Phone: ${placed.phone}`,
            `Address: ${placed.address}`,
            '',
            'Payment screenshot uploaded on the website.',
        ];
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    };

    if (!user) {
        return (
            <div className="page-body">
                <div className="empty-box">
                    <h3>Please login to continue</h3>
                    <p>You need an account to place an order.</p>
                    <Link to="/login" className="btn btn-primary">Login</Link>
                </div>
            </div>
        );
    }

    if (placed) {
        return (
            <div className="page-body">
                <motion.div
                    className="success-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="success-icon"><FiCheck /></div>
                    <h2>Order Placed!</h2>
                    <p>Order ID: <strong>{placed.id.slice(-6).toUpperCase()}</strong></p>
                    <div className="bilingual">
                        <p>Your order has been received. We will verify your payment and confirm shortly.</p>
                        <p>உங்கள் ஆர்டர் பெறப்பட்டது. உங்கள் பணம் செலுத்தலை சரிபார்த்து விரைவில் உறுதிப்படுத்துவோம்.</p>
                    </div>
                    <div className="success-actions">
                        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-primary">
                            <FaWhatsapp /> Send Order on WhatsApp
                        </a>
                        <Link to="/products" className="btn btn-outline">Continue Shopping</Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="page-body">
                <div className="empty-box">
                    <h3>Your cart is empty</h3>
                    <p>Add some products before checkout.</p>
                    <Link to="/products" className="btn btn-primary">Browse Products</Link>
                </div>
            </div>
        );
    }

    return (
        <>
            <motion.section
                className="page-hero"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>Checkout</h1>
                <p>Enter your delivery details and upload payment proof</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    <div className="cart-layout">
                        <form className="form-card" onSubmit={handleSubmit}>
                            <h3>Delivery Details</h3>

                            {error && <div className="auth-error">{error}</div>}

                            <label className="form-label">Full name</label>
                            <input
                                className="form-input"
                                name="customerName"
                                value={form.customerName}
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
                                required
                            />

                            <label className="form-label">Delivery address</label>
                            <textarea
                                className="form-textarea"
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                                required
                            />

                            <div className="pay-box">
                                Pay <strong>₹{cartTotal}</strong> via UPI to <strong>{UPI_ID}</strong>, then upload the screenshot below.
                            </div>

                            <label className="upload-box">
                                <FiUpload /> {file ? file.name : 'Upload payment screenshot'}
                                <input type="file" accept="image/*" onChange={handleFile} />
                                {preview && <img className="upload-preview" src={preview} alt="Payment proof" />}
                            </label>

                            <button className="btn btn-primary btn-block" disabled={loading}>
                                {loading ? 'Placing order...' : 'Place Order'}
                            </button>
                        </form>

                        <div className="summary-card">
                            <h3>Order Summary</h3>
                            {items.map((i) => (
                                <div className="summary-row" key={i._id}>
                                    <span>{i.name} x {i.quantity}</span>
                                    <span>₹{i.price * i.quantity}</span>
                                </div>
                            ))}
                            <div className="summary-row total">
                                <span>Total</span>
                                <span>₹{cartTotal}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}