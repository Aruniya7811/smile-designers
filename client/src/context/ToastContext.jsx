import { createContext, useCallback, useContext, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';
import '../components/Toast.css';

const ToastContext = createContext({
    showToast: () => { },
    hideToast: () => { },
});

export const useToast = () => useContext(ToastContext);

const icons = {
    success: <FiCheckCircle />,
    error: <FiAlertCircle />,
    info: <FiInfo />,
};

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);
    const idRef = useRef(0);
    const navigate = useNavigate();

    const hideToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    // duration: milliseconds. 0 kudutha neenga X click panra varaikum irukkum
    const showToast = useCallback(
        (toast) => {
            idRef.current += 1;
            const id = idRef.current;
            const duration = toast.duration === undefined ? 4000 : toast.duration;

            setToasts((prev) => [...prev.slice(-2), { id, type: 'success', ...toast }]);

            if (duration > 0) {
                setTimeout(() => hideToast(id), duration);
            }
            return id;
        },
        [hideToast]
    );

    return (
        <ToastContext.Provider value={{ showToast, hideToast }}>
            {children}

            <div className="toast-stack" aria-live="polite">
                <AnimatePresence>
                    {toasts.map((t) => (
                        <motion.div
                            key={t.id}
                            className={`app-toast ${t.type}`}
                            initial={{ opacity: 0, y: -20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.95 }}
                            transition={{ duration: 0.25 }}
                        >
                            <span className="app-toast-icon">{icons[t.type] || icons.success}</span>

                            <div className="app-toast-text">
                                <strong>{t.title}</strong>
                                {t.message}
                                {t.actionLabel && (
                                    <div>
                                        <button
                                            className="app-toast-action"
                                            onClick={() => {
                                                hideToast(t.id);
                                                if (t.actionTo) navigate(t.actionTo);
                                            }}
                                        >
                                            {t.actionLabel}
                                        </button>
                                    </div>
                                )}
                            </div>

                            <button
                                className="app-toast-close"
                                onClick={() => hideToast(t.id)}
                                aria-label="Close"
                            >
                                <FiX />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}