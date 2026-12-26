import { motion } from 'framer-motion';

export default function Placeholder({ title }) {
    return (
        <motion.div
            className="placeholder-page"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <h1>{title} Page</h1>
        </motion.div>
    );
}