import { useEffect, useState } from 'react';
import { FiTrash2 } from 'react-icons/fi';
import API, { imageUrl } from '../api';

const statuses = ['Pending', 'Verified', 'Shipped', 'Delivered'];

export default function OrdersAdmin() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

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
            setOrders((prev) => prev.map((o) => (o._id === id ? { ...o, status } : o)));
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
                                <th>Status</th>
                                <th></th>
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
                                        <button
                                            className="action-btn danger"
                                            onClick={() => handleDelete(o._id)}
                                            aria-label="Delete"
                                        >
                                            <FiTrash2 />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}