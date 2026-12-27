import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FiHeart,
    FiShoppingCart,
    FiCheck,
    FiMinus,
    FiPlus,
    FiEye,
    FiX,
} from 'react-icons/fi';
import { imageUrl } from '../api';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

function Stepper({ qty, setQty, max }) {
    return (
        <div className="qty-stepper">
            <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity"
            >
                <FiMinus />
            </button>
            <span>{qty}</span>
            <button
                type="button"
                onClick={() => setQty((q) => Math.min(max, q + 1))}
                disabled={qty >= max}
                aria-label="Increase quantity"
            >
                <FiPlus />
            </button>
        </div>
    );
}

export default function ProductCard({ product, index = 0 }) {
    const { addToCart } = useCart();
    const [liked, setLiked] = useState(false);
    const [added, setAdded] = useState(false);
    const [qty, setQty] = useState(1);
    const [quick, setQuick] = useState(false);

    const outOfStock = product.stock === 0;
    const max = product.stock > 0 ? product.stock : 99;
    const lowStock = product.stock > 0 && product.stock <= 5;

    const handleAdd = () => {
        addToCart(product, qty);
        setAdded(true);
        setQty(1);
        setTimeout(() => setAdded(false), 1400);
    };

    useEffect(() => {
        if (!quick) return;
        const onKey = (e) => {
            if (e.key === 'Escape') setQuick(false);
        };
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [quick]);

    const stockNote = outOfStock ? (
        <span className="stock-note">Out of stock</span>
    ) : lowStock ? (
        <span className="stock-note low">Only {product.stock} left</span>
    ) : null;

    const addButton = (
        <button
            className="btn btn-primary add-btn"
            onClick={handleAdd}
            disabled={outOfStock}
        >
            {added ? (
                <>
                    <FiCheck /> Added
                </>
            ) : (
                <>
                    <FiShoppingCart /> Add to Cart
                </>
            )}
        </button>
    );

    return (
        <>
            <motion.div
                className="card product-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.06 }}
                whileHover={{ y: -8 }}
            >
                <div className="card-img">
                    <img
                        src={imageUrl(product.image)}
                        alt={product.name}
                        loading="lazy"
                        onClick={() => setQuick(true)}
                    />
                    <button
                        className={liked ? 'heart active' : 'heart'}
                        onClick={() => setLiked(!liked)}
                        aria-label="Wishlist"
                    >
                        <FiHeart />
                    </button>
                    <button className="quick-btn" onClick={() => setQuick(true)}>
                        <FiEye /> Quick view
                    </button>
                </div>

                <div className="card-body">
                    <h3>{product.name}</h3>
                    {product.description && (
                        <p className="card-desc clamp-2">{product.description}</p>
                    )}
                    <p className="price">₹{product.price}</p>
                    <span className="tag">{product.category}</span>
                    {stockNote}

                    <div className="buy-row">
                        {!outOfStock && <Stepper qty={qty} setQty={setQty} max={max} />}
                        {addButton}
                    </div>
                </div>
            </motion.div>

            {createPortal(
                <AnimatePresence>
                    {quick && (
                        <motion.div
                            className="qv-backdrop"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setQuick(false)}
                        >
                            <motion.div
                                className="qv-box"
                                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                                transition={{ duration: 0.25 }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <button
                                    className="qv-close"
                                    onClick={() => setQuick(false)}
                                    aria-label="Close"
                                >
                                    <FiX />
                                </button>

                                <img className="qv-img" src={imageUrl(product.image)} alt={product.name} />

                                <div className="qv-info">
                                    <span className="tag">{product.category}</span>
                                    <h3>{product.name}</h3>
                                    <p className="price qv-price">₹{product.price}</p>
                                    {product.description && (
                                        <p className="qv-desc">{product.description}</p>
                                    )}
                                    {stockNote}
                                    <div className="buy-row">
                                        {!outOfStock && <Stepper qty={qty} setQty={setQty} max={max} />}
                                        {addButton}
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}