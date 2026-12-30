import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch,
  FiShoppingCart,
  FiMenu,
  FiX,
  FiLogOut,
  FiPackage,
  FiGrid,
  FiBell,
  FiBookOpen,
} from 'react-icons/fi';
import UserMenu from './UserMenu';
import InstallButton from './InstallButton';
import NotificationBell from './NotificationBell';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../context/NotificationContext';
import './Navbar.css';
import './NavExtras.css';

const links = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Products' },
  { to: '/courses', label: 'Courses' },
  { to: '/works', label: 'Completed Works' },
  { to: '/booking', label: 'Booking' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const { unread } = useNotifications();
  const navigate = useNavigate();

  // Menu open la irukkum pothu background scroll aagakoodadhu
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Screen periya aana menu auto close
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeAll = () => {
    setOpen(false);
    setSearchOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    navigate(`/products?search=${encodeURIComponent(q)}`);
    setQuery('');
    closeAll();
  };

  const handleLogout = () => {
    logout();
    closeAll();
    navigate('/');
  };

  return (
    <>
      <motion.header
        className="navbar"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="navbar-inner">
          <Link to="/" className="logo" onClick={closeAll}>
            <span className="logo-s">S</span>
            <span className="logo-mile">MILE</span>
            <span className="logo-designer">Designer</span>
          </Link>

          <nav className="nav-links">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-icons">
            <button
              className="icon-btn hide-mobile"
              aria-label="Search"
              onClick={() => setSearchOpen(!searchOpen)}
            >
              {searchOpen ? <FiX /> : <FiSearch />}
            </button>
            <div className="hide-mobile">
              <InstallButton variant="icon" />
            </div>
            <div className="hide-mobile">
              <UserMenu />
            </div>
            <NotificationBell />
            <Link to="/cart" className="icon-btn cart-btn" aria-label="Cart" onClick={closeAll}>
              <FiShoppingCart />
              <span className="cart-badge">{cartCount}</span>
            </Link>
            <button
              className="icon-btn menu-btn"
              onClick={() => setOpen(true)}
              aria-label="Menu"
            >
              <FiMenu />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.form
              className="nav-search"
              onSubmit={handleSearch}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="nav-search-box">
                <FiSearch />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <button className="btn btn-primary" type="submit">
                  Search
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.header>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="mobile-screen"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.3 }}
            >
              <div className="ms-top">
                <Link to="/" className="logo" onClick={closeAll}>
                  <span className="logo-s">S</span>
                  <span className="logo-mile">MILE</span>
                  <span className="logo-designer">Designer</span>
                </Link>
                <button className="icon-btn" onClick={closeAll} aria-label="Close menu">
                  <FiX />
                </button>
              </div>

              <form className="ms-search" onSubmit={handleSearch}>
                <FiSearch />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </form>

              <nav className="ms-links">
                {links.map((l, i) => (
                  <motion.div
                    key={l.to}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                  >
                    <NavLink
                      to={l.to}
                      end={l.to === '/'}
                      onClick={closeAll}
                      className={({ isActive }) =>
                        isActive ? 'ms-link active' : 'ms-link'
                      }
                    >
                      {l.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>

              <div className="ms-bottom">
                <Link to="/cart" className="ms-row" onClick={closeAll}>
                  <FiShoppingCart /> Cart
                  <span className="ms-count">{cartCount}</span>
                </Link>

                <InstallButton variant="row" />

                {user ? (
                  <>
                    <p className="ms-user">Hi, {user.name}</p>
                    <Link to="/notifications" className="ms-row" onClick={closeAll}>
                      <FiBell /> Notifications
                      {unread > 0 && <span className="ms-count">{unread}</span>}
                    </Link>
                    <Link to="/my-orders" className="ms-row" onClick={closeAll}>
                      <FiPackage /> My Orders
                    </Link>
                    <Link to="/my-bookings" className="ms-row" onClick={closeAll}>
                      <FiBookOpen /> My Bookings
                    </Link>
                    {user.role === 'admin' && (
                      <Link to="/admin" className="ms-row" onClick={closeAll}>
                        <FiGrid /> Admin Panel
                      </Link>
                    )}
                    <button className="ms-row" onClick={handleLogout}>
                      <FiLogOut /> Logout
                    </button>
                  </>
                ) : (
                  <div className="ms-auth">
                    <Link to="/login" className="btn btn-primary" onClick={closeAll}>
                      Login
                    </Link>
                    <Link to="/register" className="btn btn-outline" onClick={closeAll}>
                      Sign Up
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}