import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    FiScissors,
    FiBookOpen,
    FiShoppingBag,
    FiGift,
    FiAward,
    FiTruck,
    FiShield,
    FiSearch,
    FiArrowRight,
    FiChevronLeft,
    FiChevronRight,
    FiClock,
    FiMonitor,
    FiTag,
} from 'react-icons/fi';
import API, { imageUrl } from '../api';
import ProductCard from '../components/ProductCard';
import './Home.css';

const FadeUp = ({ children, delay = 0, className = '' }) => (
    <motion.div
        className={className}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay }}
    >
        {children}
    </motion.div>
);

const quickLinks = [
    { icon: <FiScissors />, label: 'Aari Work' },
    { icon: <FiBookOpen />, label: 'Blouse Classes' },
    { icon: <FiShoppingBag />, label: 'Craft Products' },
    { icon: <FiGift />, label: 'Custom Orders' },
];

const trustItems = [
    { icon: <FiAward />, title: 'Quality Products', text: 'Best Craft Materials' },
    { icon: <FiBookOpen />, title: 'Expert Training', text: 'Learn From Experts' },
    { icon: <FiTruck />, title: 'Fast & Safe Delivery', text: 'Across India' },
    { icon: <FiShield />, title: 'Secure Payments', text: 'Multiple Options' },
];

const categories = [
    'All',
    'Aari Materials',
    'Blouse Pieces',
    'Threads',
    'Beads & Stones',
    'Others',
];

export default function Home() {
    const [products, setProducts] = useState([]);
    const [courses, setCourses] = useState([]);
    const [works, setWorks] = useState([]);
    const [category, setCategory] = useState('All');
    const [search, setSearch] = useState('');
    const carouselRef = useRef(null);

    useEffect(() => {
        API.get('/products').then((res) => setProducts(res.data)).catch(() => { });
        API.get('/courses').then((res) => setCourses(res.data)).catch(() => { });
        API.get('/works').then((res) => setWorks(res.data)).catch(() => { });
    }, []);

    const filteredProducts = products
        .filter((p) => category === 'All' || p.category === category)
        .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
        .slice(0, 8);

    const scrollCarousel = (direction) => {
        if (carouselRef.current) {
            carouselRef.current.scrollBy({ left: direction * 320, behavior: 'smooth' });
        }
    };

    return (
        <div className="home">
            {/* HERO */}
            <section className="hero">
                <div className="hero-inner container">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="hero-welcome">WELCOME TO</p>
                        <h1 className="hero-title">
                            <span className="hero-s">S</span>MILE <span className="hero-script">Designer</span>
                        </h1>
                        <p className="hero-tagline">Designing Creativity, One Smile at a Time</p>

                        <div className="hero-quick">
                            {quickLinks.map((q, i) => (
                                <motion.div
                                    key={q.label}
                                    className="hero-quick-item"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 + i * 0.15 }}
                                >
                                    <span className="hero-quick-icon">{q.icon}</span>
                                    <span>{q.label}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="hero-buttons">
                            <Link to="/products" className="btn btn-primary">
                                Explore Products <FiArrowRight />
                            </Link>
                            <Link to="/courses" className="btn btn-outline">
                                Join Our Courses
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-image"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.2 }}
                    >
                        <img
                            src="/hero.jpg"
                            alt="Handmade with love"
                            onError={(e) => {
                                e.currentTarget.style.display = 'none';
                            }}
                        />
                        <span className="hero-badge">Handmade With Love ♡</span>
                    </motion.div>
                </div>
            </section>

            {/* TRUST BAR */}
            <section className="trust-bar">
                <div className="container trust-inner">
                    {trustItems.map((t, i) => (
                        <FadeUp key={t.title} delay={i * 0.1} className="trust-item">
                            <span className="trust-icon">{t.icon}</span>
                            <div>
                                <h4>{t.title}</h4>
                                <p>{t.text}</p>
                            </div>
                        </FadeUp>
                    ))}
                </div>
            </section>

            {/* PRODUCTS */}
            <section className="section">
                <div className="container">
                    <FadeUp className="section-head">
                        <div>
                            <h2 className="section-title">Our Products</h2>
                            <p className="section-sub">
                                Explore our handpicked collection of craft essentials and finished products.
                            </p>
                        </div>
                        <Link to="/products" className="view-all">
                            View All <FiArrowRight />
                        </Link>
                    </FadeUp>

                    <FadeUp className="filter-row">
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
                    </FadeUp>

                    {filteredProducts.length === 0 ? (
                        <p className="empty-text">No products found.</p>
                    ) : (
                        <div className="grid grid-4">
                            {filteredProducts.map((p, i) => (
                                <ProductCard key={p._id} product={p} index={i} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* COURSES */}
            <section className="section section-alt">
                <div className="container">
                    <FadeUp className="section-head">
                        <div>
                            <h2 className="section-title">Our Courses</h2>
                            <p className="section-sub">Learn the art of crafting with our expert-led courses.</p>
                        </div>
                        <Link to="/courses" className="view-all">
                            View All <FiArrowRight />
                        </Link>
                    </FadeUp>

                    {courses.length === 0 ? (
                        <p className="empty-text">No courses added yet.</p>
                    ) : (
                        <div className="grid grid-4">
                            {courses.slice(0, 4).map((c, i) => (
                                <motion.div
                                    key={c._id}
                                    className="card course-card"
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    whileHover={{ y: -8 }}
                                >
                                    <div className="card-img">
                                        <img src={imageUrl(c.image)} alt={c.name} />
                                    </div>
                                    <div className="card-body">
                                        <h3>{c.name}</h3>
                                        <ul className="course-info">
                                            <li><FiClock /> Duration: {c.duration}</li>
                                            <li><FiTag /> Fee: ₹{c.fee}</li>
                                            <li><FiMonitor /> {c.mode}</li>
                                        </ul>
                                        <Link
                                            to={`/booking?course=${c._id}`}
                                            className="btn btn-primary btn-block"
                                        >
                                            Register Now
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* COMPLETED WORKS */}
            <section className="section">
                <div className="container">
                    <FadeUp className="section-head">
                        <div>
                            <h2 className="section-title">Completed Works</h2>
                            <p className="section-sub">A glimpse of our creativity and happy customers.</p>
                        </div>
                        <Link to="/works" className="view-all">
                            View All <FiArrowRight />
                        </Link>
                    </FadeUp>

                    {works.length === 0 ? (
                        <p className="empty-text">No works added yet.</p>
                    ) : (
                        <div className="carousel-wrap">
                            <button className="carousel-btn" onClick={() => scrollCarousel(-1)} aria-label="Previous">
                                <FiChevronLeft />
                            </button>
                            <div className="carousel" ref={carouselRef}>
                                {works.map((w) => (
                                    <motion.div
                                        key={w._id}
                                        className="carousel-item"
                                        whileHover={{ scale: 1.04 }}
                                    >
                                        <img src={imageUrl(w.image)} alt={w.title} />
                                    </motion.div>
                                ))}
                            </div>
                            <button className="carousel-btn" onClick={() => scrollCarousel(1)} aria-label="Next">
                                <FiChevronRight />
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* CUSTOM DESIGN CTA */}
            <FadeUp className="container">
                <div className="cta-banner">
                    <div>
                        <h3 className="cta-title">Have a Custom Design in Mind?</h3>
                        <p>We create custom designs as per your imagination.</p>
                    </div>
                    <Link to="/contact" className="btn btn-primary">
                        Contact Us <FiArrowRight />
                    </Link>
                </div>
            </FadeUp>
        </div>
    );
}