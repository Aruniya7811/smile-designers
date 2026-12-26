import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import API, { imageUrl } from '../api';
import './Pages.css';

export default function Works() {
    const [works, setWorks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        API.get('/works')
            .then((res) => setWorks(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, []);

    return (
        <>
            <motion.section
                className="page-hero"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>Completed Works</h1>
                <p>A glimpse of our creativity and happy customers</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    {loading ? (
                        <p className="empty-text">Loading works...</p>
                    ) : works.length === 0 ? (
                        <p className="empty-text">No works added yet.</p>
                    ) : (
                        <div className="works-grid">
                            {works.map((w, i) => (
                                <motion.div
                                    key={w._id}
                                    className="work-item"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: Math.min(i, 10) * 0.05 }}
                                    onClick={() => setSelected(w)}
                                >
                                    <img src={imageUrl(w.image)} alt={w.title} />
                                    <div className="work-caption">
                                        <h4>{w.title}</h4>
                                        <p>{w.category}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <AnimatePresence>
                {selected && (
                    <motion.div
                        className="lightbox"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            className="lightbox-box"
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.85, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close">
                                <FiX />
                            </button>
                            <img src={imageUrl(selected.image)} alt={selected.title} />
                            <div className="lightbox-info">
                                <h3>{selected.title}</h3>
                                {selected.description && <p>{selected.description}</p>}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}