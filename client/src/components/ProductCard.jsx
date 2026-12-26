import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingCart, FiCheck } from 'react-icons/fi';
import { imageUrl } from '../api';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product, index = 0 }) {
    const { addToCart } = useCart();
    const [liked, setLiked] = useState(false);
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 1200);
    };

    return (
        <motion.div
            className="card product-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.06 }}
            whileHover={{ y: -8 }}
        >
            <div className="card-img">
                <img src={imageUrl(product.image)} alt={product.name} />
                <button
                    className={liked ? 'heart active' : 'heart'}
                    onClick={() => setLiked(!liked)}
                    aria-label="Wishlist"
                >
                    <FiHeart />
                </button>
            </div>
            <div className="card-body">
                <h3>{product.name}</h3>
                {product.description && <p className="card-desc">{product.description}</p>}
                <p className="price">₹{product.price}</p>
                <span className="tag">{product.category}</span>
                {product.stock === 0 && <span className="stock-note">Out of stock</span>}
                <button
                    className="btn btn-primary btn-block"
                    onClick={handleAdd}
                    disabled={product.stock === 0}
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
            </div>
        </motion.div>
    );
}