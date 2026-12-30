import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiBell, FiX } from 'react-icons/fi';
import API from '../api';
import { useAuth } from './AuthContext';
import '../components/Notifications.css';

const NotificationContext = createContext({
    items: [],
    unread: 0,
    loaded: false,
    refresh: () => { },
    markRead: () => { },
    markAllRead: () => { },
});

export const useNotifications = () => useContext(NotificationContext);

export function NotificationProvider({ children }) {
    const { user } = useAuth();
    const userId = user?._id;
    const navigate = useNavigate();
    const { pathname } = useLocation();

    const [items, setItems] = useState([]);
    const [unread, setUnread] = useState(0);
    const [loaded, setLoaded] = useState(false);
    const [toast, setToast] = useState(null);

    const loadedRef = useRef(false);
    const lastUnreadRef = useRef(0);

    const refresh = useCallback(async () => {
        if (!userId) return;
        try {
            const { data } = await API.get('/notifications');
            setItems(data.items);
            setUnread(data.unread);
            setLoaded(true);

            // Mudhal load ku popup kaattaadhu, appuram unread athigam aana mattum
            if (loadedRef.current && data.unread > lastUnreadRef.current) {
                const latest = data.items.find((n) => !n.read);
                if (latest) setToast(latest);
            }
            lastUnreadRef.current = data.unread;
            loadedRef.current = true;
        } catch {
            // network / token issue na silent ah vittuduvom
        }
    }, [userId]);

    // Login / logout aanadhum reset, login la irundha 45 vinadi ku oru thadavai check
    useEffect(() => {
        loadedRef.current = false;
        lastUnreadRef.current = 0;
        setToast(null);
        setLoaded(false);

        if (!userId) {
            setItems([]);
            setUnread(0);
            return undefined;
        }

        refresh();

        const timer = setInterval(() => {
            if (document.visibilityState === 'visible') refresh();
        }, 45000);
        const onFocus = () => refresh();
        window.addEventListener('focus', onFocus);

        return () => {
            clearInterval(timer);
            window.removeEventListener('focus', onFocus);
        };
    }, [userId, refresh]);

    // Popup 7 vinadi la thaanaaga maraiyum
    useEffect(() => {
        if (!toast) return undefined;
        const t = setTimeout(() => setToast(null), 7000);
        return () => clearTimeout(t);
    }, [toast]);

    const markRead = useCallback(
        async (id) => {
            const target = items.find((n) => n._id === id);
            if (!target || target.read) return;

            const next = Math.max(unread - 1, 0);
            setItems((prev) => prev.map((n) => (n._id === id ? { ...n, read: true } : n)));
            setUnread(next);
            lastUnreadRef.current = next;

            try {
                await API.put(`/notifications/${id}/read`);
            } catch {
                // ignore
            }
        },
        [items, unread]
    );

    const markAllRead = useCallback(async () => {
        setItems((prev) => prev.map((n) => ({ ...n, read: true })));
        setUnread(0);
        lastUnreadRef.current = 0;

        try {
            await API.put('/notifications/read-all');
        } catch {
            // ignore
        }
    }, []);

    const openToast = () => {
        if (!toast) return;
        markRead(toast._id);
        navigate(toast.link || '/notifications');
        setToast(null);
    };

    const showToast =
        toast && !pathname.startsWith('/admin') && !pathname.startsWith('/notifications');

    return (
        <NotificationContext.Provider
            value={{ items, unread, loaded, refresh, markRead, markAllRead }}
        >
            {children}

            {showToast && (
                <div className="nt-toast" role="status" onClick={openToast}>
                    <span className="nt-toast-icon">
                        <FiBell />
                    </span>
                    <div className="nt-toast-text">
                        <strong>{toast.title}</strong>
                        <span>{toast.message}</span>
                    </div>
                    <button
                        className="nt-toast-close"
                        onClick={(e) => {
                            e.stopPropagation();
                            setToast(null);
                        }}
                        aria-label="Close"
                    >
                        <FiX />
                    </button>
                </div>
            )}
        </NotificationContext.Provider>
    );
}