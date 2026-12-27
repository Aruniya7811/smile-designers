import { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import {
    FiGrid,
    FiShoppingBag,
    FiBookOpen,
    FiImage,
    FiPackage,
    FiCalendar,
    FiMessageSquare,
    FiUsers,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import ResourceManager from '../admin/ResourceManager';
import Dashboard from '../admin/Dashboard';
import OrdersAdmin from '../admin/OrdersAdmin';
import BookingsAdmin from '../admin/BookingsAdmin';
import MessagesAdmin from '../admin/MessagesAdmin';
import UsersAdmin from '../admin/UsersAdmin';
import './Pages.css';
import './Cart.css';
import './Auth.css';
import './Admin.css';

const productFields = [
    { name: 'name', label: 'Product name', required: true },
    {
        name: 'category',
        label: 'Category',
        type: 'select',
        required: true,
        options: ['Aari Materials', 'Blouse Pieces', 'Threads', 'Beads & Stones', 'Others'],
    },
    { name: 'price', label: 'Price (₹)', type: 'number', required: true },
    { name: 'stock', label: 'Stock', type: 'number', defaultValue: 10 },
    { name: 'description', label: 'Description', type: 'textarea' },
];

const productColumns = [
    { label: 'Name', render: (i) => i.name },
    { label: 'Category', render: (i) => i.category },
    { label: 'Price', render: (i) => `₹${i.price}` },
    { label: 'Stock', render: (i) => i.stock },
];

const courseFields = [
    { name: 'name', label: 'Course name', required: true },
    { name: 'duration', label: 'Duration', required: true, placeholder: 'e.g. 30 Days' },
    { name: 'fee', label: 'Fee (₹)', type: 'number', required: true },
    {
        name: 'mode',
        label: 'Mode',
        type: 'select',
        required: true,
        options: ['Online / Offline', 'Online', 'Offline'],
    },
    {
        name: 'seats',
        label: 'Total seats (0 = unlimited)',
        type: 'number',
        defaultValue: 0,
    },
    {
        name: 'batchInfo',
        label: 'Batch info',
        placeholder: 'e.g. Morning batch, 10 AM to 12 PM',
    },
    { name: 'description', label: 'Description', type: 'textarea' },
];

const courseColumns = [
    { label: 'Name', render: (i) => i.name },
    { label: 'Duration', render: (i) => i.duration },
    { label: 'Fee', render: (i) => `₹${i.fee}` },
    { label: 'Mode', render: (i) => i.mode },
    {
        label: 'Seats',
        render: (i) => (i.seats > 0 ? `${i.booked || 0} / ${i.seats} booked` : 'Unlimited'),
    },
];

const workFields = [
    { name: 'title', label: 'Title', required: true },
    { name: 'category', label: 'Category', defaultValue: 'Blouse Work' },
    { name: 'description', label: 'Description', type: 'textarea' },
];

const workColumns = [
    { label: 'Title', render: (i) => i.title },
    { label: 'Category', render: (i) => i.category },
];

const tabs = [
    { key: 'dashboard', label: 'Dashboard', icon: <FiGrid /> },
    { key: 'products', label: 'Products', icon: <FiShoppingBag /> },
    { key: 'courses', label: 'Courses', icon: <FiBookOpen /> },
    { key: 'works', label: 'Completed Works', icon: <FiImage /> },
    { key: 'orders', label: 'Orders', icon: <FiPackage /> },
    { key: 'bookings', label: 'Bookings', icon: <FiCalendar /> },
    { key: 'messages', label: 'Messages', icon: <FiMessageSquare /> },
    { key: 'users', label: 'Users', icon: <FiUsers /> },
];

export default function Admin() {
    const { user } = useAuth();
    const [tab, setTab] = useState('dashboard');

    if (!user) return <Navigate to="/login" replace />;

    if (user.role !== 'admin') {
        return (
            <div className="page-body">
                <div className="empty-box">
                    <h3>Not authorized</h3>
                    <p>Only admins can open this page.</p>
                    <Link to="/" className="btn btn-primary">
                        Go Home
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-wrap">
            <aside className="admin-side">
                <h3>Admin Panel</h3>
                {tabs.map((t) => (
                    <button
                        key={t.key}
                        className={tab === t.key ? 'admin-tab active' : 'admin-tab'}
                        onClick={() => setTab(t.key)}
                    >
                        {t.icon} {t.label}
                    </button>
                ))}
            </aside>

            <div className="admin-main">
                {tab === 'dashboard' && <Dashboard />}
                {tab === 'products' && (
                    <ResourceManager
                        title="Products"
                        endpoint="/products"
                        fields={productFields}
                        columns={productColumns}
                    />
                )}
                {tab === 'courses' && (
                    <ResourceManager
                        title="Courses"
                        endpoint="/courses"
                        fields={courseFields}
                        columns={courseColumns}
                        imageRequired={false}
                    />
                )}
                {tab === 'works' && (
                    <ResourceManager
                        title="Completed Works"
                        endpoint="/works"
                        fields={workFields}
                        columns={workColumns}
                        nameKey="title"
                    />
                )}
                {tab === 'orders' && <OrdersAdmin />}
                {tab === 'bookings' && <BookingsAdmin />}
                {tab === 'messages' && <MessagesAdmin />}
                {tab === 'users' && <UsersAdmin />}
            </div>
        </div>
    );
}