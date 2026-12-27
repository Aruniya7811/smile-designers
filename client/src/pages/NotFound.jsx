import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Pages.css';
import './Cart.css';

export default function NotFound() {
    return (
        <div className="page-body">
            <motion.div
                className="empty-box"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
            >
                <h1
                    style={{
                        fontFamily: 'var(--font-script)',
                        fontSize: '5rem',
                        fontWeight: 400,
                        lineHeight: 1,
                        color: 'var(--primary)',
                    }}
                >
                    404
                </h1>
                <h3>Page not found</h3>
                <p>The page you are looking for does not exist or has been moved.</p>
                <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/" className="btn btn-primary">
                        Go Home
                    </Link>
                    <Link to="/products" className="btn btn-outline">
                        Browse Products
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}