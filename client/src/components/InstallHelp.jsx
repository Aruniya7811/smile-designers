import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX } from 'react-icons/fi';
import './InstallButton.css';

const getSteps = () => {
    const ua = navigator.userAgent;
    const ios =
        /iPad|iPhone|iPod/.test(ua) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const android = /Android/i.test(ua);

    if (ios) {
        return {
            title: 'Install on iPhone / iPad',
            list: [
                'Open this website in Safari',
                'Tap the Share button',
                'Scroll down and tap "Add to Home Screen"',
                'Tap Add',
            ],
        };
    }

    if (android) {
        return {
            title: 'Install on Android',
            list: [
                'Open this website in Chrome',
                'Tap the 3-dot menu at the top right',
                'Tap "Install app" or "Add to Home screen"',
                'Tap Install',
            ],
        };
    }

    return {
        title: 'Install on your computer',
        list: [
            'Open this website in Chrome or Edge',
            'Click the install icon at the right end of the address bar',
            'Click Install',
        ],
    };
};

export default function InstallHelp({ open, onClose }) {
    const info = open ? getSteps() : null;

    return createPortal(
        <AnimatePresence>
            {open && (
                <motion.div
                    className="ih-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="ih-box"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button className="ih-close" onClick={onClose} aria-label="Close">
                            <FiX />
                        </button>
                        <h3>{info.title}</h3>
                        <ol>
                            {info.list.map((s) => (
                                <li key={s}>{s}</li>
                            ))}
                        </ol>
                        <button className="btn btn-primary" onClick={onClose}>
                            Got it
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}