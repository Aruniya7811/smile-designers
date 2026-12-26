import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { imageUrl } from '../api';
import './Pages.css';
import './Cart.css';

export default function Cart() {
    const { items, updateQty, removeFromCart, cartTotal } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();

    const handleCheckout = () => {
        if (!user) {
            navigate('/login');
        } else {
            navigate('/checkout');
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
                <h1>Your Cart</h1>
                <p>Review your items before checkout</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    {items.length === 0 ? (
                        <div className="empty-box">
                            <FiShoppingBag />
                            <h3>Your cart is empty</h3>
                            <p>Add some craft products to get started.</p>
                            <Link to="/products" className="btn btn-primary">
                                Browse Products
                            </Link>
                        </div>
                    ) : (
                        <div className="cart-layout">
                            <div>
                                <AnimatePresence>
                                    {items.map((item) => (
                                        <motion.div
                                            key={item._id}
                                            className="cart-item"
                                            layout
                                            initial={{ opacity: 0, x: -30 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 40 }}
                                            transition={{ duration: 0.3 }}
                                        >
                                            <img src={imageUrl(item.image)} alt={item.name} />
                                            <div className="cart-item-info">
                                                <h3>{item.name}</h3>
                                                <p className="price">₹{item.price}</p>
                                                <div className="qty">
                                                    <button onClick={() => updateQty(item._id, item.quantity - 1)} aria-label="Decrease">
                                                        <FiMinus />
                                                    </button>
                                                    <span>{item.quantity}</span>
                                                    <button onClick={() => updateQty(item._id, item.quantity + 1)} aria-label="Increase">
                                                        <FiPlus />
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="cart-line-total">₹{item.price * item.quantity}</div>
                                            <button
                                                className="cart-remove"
                                                onClick={() => removeFromCart(item._id)}
                                                aria-label="Remove"
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>

                            <div className="summary-card">
                                <h3>Order Summary</h3>
                                <div className="summary-row">
                                    <span>Items</span>
                                    <span>{items.reduce((s, i) => s + i.quantity, 0)}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Subtotal</span>
                                    <span>₹{cartTotal}</span>
                                </div>
                                <div className="summary-row total">
                                    <span>Total</span>
                                    <span>₹{cartTotal}</span>
                                </div>
                                <button className="btn btn-primary btn-block" style={{ marginTop: 18 }} onClick={handleCheckout}>
                                    {user ? 'Proceed to Checkout' : 'Login to Checkout'}
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}