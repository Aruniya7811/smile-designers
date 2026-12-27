import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import API from '../api';
import ProductCard from '../components/ProductCard';
import './Pages.css';
import './Products.css';

export default function Products() {
    const [searchParams] = useSearchParams();
    const urlSearch = searchParams.get('search') || '';

    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState('All');
    const [search, setSearch] = useState(urlSearch);
    const [sort, setSort] = useState('newest');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setSearch(urlSearch);
        if (urlSearch) setCategory('All');
    }, [urlSearch]);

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

    const sorted = [...filtered].sort((a, b) => {
        if (sort === 'low') return a.price - b.price;
        if (sort === 'high') return b.price - a.price;
        if (sort === 'name') return a.name.localeCompare(b.name);
        return 0;
    });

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

                    {!loading && (
                        <div className="result-row">
                            <span className="result-count">
                                Showing {sorted.length} {sorted.length === 1 ? 'product' : 'products'}
                            </span>
                            <label className="sort-wrap">
                                Sort by
                                <select
                                    className="sort-select"
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                >
                                    <option value="newest">Newest</option>
                                    <option value="low">Price: Low to High</option>
                                    <option value="high">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </label>
                        </div>
                    )}

                    {loading ? (
                        <p className="empty-text">Loading products...</p>
                    ) : sorted.length === 0 ? (
                        <p className="empty-text">No products found.</p>
                    ) : (
                        <div className="grid grid-4">
                            {sorted.map((p, i) => (
                                <ProductCard key={p._id} product={p} index={i} />
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}