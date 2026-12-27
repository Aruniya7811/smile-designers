import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import './UserMenu.css';

export default function UserMenu() {
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleClick = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    if (!user) {
        return (
            <Link to="/login" className="icon-btn" aria-label="Login">
                <FiUser />
            </Link>
        );
    }

    return (
        <div className="user-menu" ref={ref}>
            <button
                className="icon-btn user-avatar"
                onClick={() => setOpen(!open)}
                aria-label="Account"
            >
                {user.name.charAt(0).toUpperCase()}
            </button>

            {open && (
                <div className="user-dropdown">
                    <p className="user-name">Hi, {user.name}</p>
                    <Link to="/my-orders" onClick={() => setOpen(false)}>
                        My Orders
                    </Link>
                    <Link to="/my-bookings" onClick={() => setOpen(false)}>
                        My Bookings
                    </Link>
                    {user.role === 'admin' && (
                        <Link to="/admin" onClick={() => setOpen(false)}>
                            Admin Panel
                        </Link>
                    )}
                    <button
                        onClick={() => {
                            logout();
                            setOpen(false);
                            navigate('/');
                        }}
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    );
}