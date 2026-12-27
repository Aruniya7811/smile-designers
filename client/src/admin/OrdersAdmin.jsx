import { useEffect, useState } from 'react';
import { FiTrash2, FiTruck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import API, { imageUrl } from '../api';
import UpdateModal from './UpdateModal';
import { whatsappLink, orderMessage } from './helpers';

const statuses = ['Pending', 'Verified', 'Shipped', 'Delivered'];

const modalFields = [
    { name: 'status', label: 'Status', type: 'select', options: statuses },
    {
        name: 'courier',
        label: 'Courier / delivery partner',
        placeholder: 'e.g. India Post, DTDC',
    },
    { name: 'trackingId', label: 'Tracking ID', placeholder: 'e.g. EW123456789IN' },
    { name: 'trackingUrl', label: 'Tracking link (optional)', placeholder: 'https://...' },
    {
        name: 'note',
        label: 'Message to customer (optional)',
        type: 'textarea',
        placeholder: 'e.g. Parcel handed over to courier today',
    },
];

export default function OrdersAdmin() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);

    const load = () => {
        API.get('/orders')
            .then((res) => setOrders(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, []);

    const changeStatus = async (id, status) => {
        try {
            await API.put(`/orders/${id}/status`, { status });
            load();
        } catch {
            alert('Could not update status.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this order?')) return;
        try {
            await API.delete(`/orders/${id}`);
            load();
        } catch {
            alert('Could not delete.');
        }
    };

    const saveTracking = async (values) => {
        await API.put(`/orders/${editing._id}/status`, values);
        load();
    };

    return (
        <div>
            <div className="admin-head">
                <h2>Orders</h2>
            </div>

            {loading ? (
                <p className="empty-text">Loading...</p>
            ) : orders.length === 0 ? (
                <p className="empty-text">No orders yet.</p>
            ) : (
                <div className="table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Order</th>
                                <th>Customer</th>
                                <th>Address</th>
                                <th>Items</th>
                                <th>Total</th>
                                <th>Payment</th>
                                <th>Tracking</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map((o) => (
                                <tr key={o._id}>
                                    <td>
                                        <strong>{o._id.slice(-6).toUpperCase()}</strong>
                                        <br />
                                        <small>{new Date(o.createdAt).toLocaleDateString()}</small>
                                    </td>
                                    <td>
                                        {o.customerName}
                                        <br />
                                        <small>{o.phone}</small>
                                    </td>
                                    <td className="wrap-cell">{o.address}</td>
                                    <td className="wrap-cell">
                                        {o.products.map((p, i) => (
                                            <div key={i}>
                                                {p.product?.name || 'Item'} x {p.quantity}
                                            </div>
                                        ))}
                                    </td>
                                    <td>₹{o.totalAmount}</td>
                                    <td>
                                        {o.paymentScreenshot ? (
                                            <a
                                                href={imageUrl(o.paymentScreenshot)}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="link-btn"
                                            >
                                                View
                                            </a>
                                        ) : (
                                            '-'
                                        )}
                                    </td>
                                    <td className="wrap-cell">
                                        {o.courier || o.trackingId ? (
                                            <>
                                                {o.courier || 'Courier'}
                                                <br />
                                                <small>{o.trackingId || '-'}</small>
                                            </>
                                        ) : (
                                            '-'
                                        )}
                                    </td>
                                    <td>
                                        <select
                                            className={`status-select ${o.status}`}
                                            value={o.status}
                                            onChange={(e) => changeStatus(o._id, e.target.value)}
                                        >
                                            {statuses.map((s) => (
                                                <option key={s} value={s}>
                                                    {s}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td>
                                        <div className="row-actions">
                                            <button
                                                className="action-btn"
                                                onClick={() => setEditing(o)}
                                                aria-label="Update tracking"
                                                title="Update status and tracking"
                                            >
                                                <FiTruck />
                                            </button>
                                            <a
                                                className="action-btn wa"
                                                href={whatsappLink(o.phone, orderMessage(o))}
                                                target="_blank"
                                                rel="noreferrer"
                                                aria-label="Send update on WhatsApp"
                                                title="Send update on WhatsApp"
                                            >
                                                <FaWhatsapp />
                                            </a>
                                            <button
                                                className="action-btn danger"
                                                onClick={() => handleDelete(o._id)}
                                                aria-label="Delete"
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {editing && (
                <UpdateModal
                    title={`Order ${editing._id.slice(-6).toUpperCase()} - tracking`}
                    hint="Save pannina customer ku My Orders la update and notification save aagum."
                    fields={modalFields}
                    initial={{
                        status: editing.status,
                        courier: editing.courier || '',
                        trackingId: editing.trackingId || '',
                        trackingUrl: editing.trackingUrl || '',
                        note: '',
                    }}
                    onSave={saveTracking}
                    onClose={() => setEditing(null)}
                />
            )}
        </div>
    );
}