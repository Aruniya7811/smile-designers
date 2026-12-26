import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import API from '../api';
import ProductCard from '../components/ProductCard';
import './Pages.css';

export default function Products() {
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState('All');
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        API.get('/products')
            .then((res) => setProducts(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    const categories = ['All', ...new Set(products.map((p) => p.category))];

    const filtered = products
        .filter((p) => category === 'All' || p.category === category)
        .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <>
            <motion.section
                className="page-hero"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>Our Products</h1>
                <p>Handpicked craft essentials and finished products</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    <div className="filter-row">
                        <div className="chips">
                            {categories.map((c) => (
                                <button
                                    key={c}
                                    className={category === c ? 'chip active' : 'chip'}
                                    onClick={() => setCategory(c)}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                        <div className="search-box">
                            <FiSearch />
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {loading ? (
                        <p className="empty-text">Loading products...</p>
                    ) : filtered.length === 0 ? (
                        <p className="empty-text">No products found.</p>
                    ) : (
                        <div className="grid grid-4">
                            {filtered.map((p, i) => (
                                <ProductCard key={p._id} product={p} index={i} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}