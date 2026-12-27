import { useEffect, useState } from 'react';
import { FiTrash2, FiEdit2 } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import API, { imageUrl } from '../api';
import UpdateModal from './UpdateModal';
import { whatsappLink, bookingMessage } from './helpers';

const statuses = ['Pending', 'Verified', 'Confirmed'];

const modalFields = [
    { name: 'status', label: 'Status', type: 'select', options: statuses },
    {
        name: 'note',
        label: 'Message to student (optional)',
        type: 'textarea',
        placeholder: 'e.g. Class starts Monday 10 AM. Please bring your own needle.',
    },
];

export default function BookingsAdmin() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editing, setEditing] = useState(null);

    const load = () => {
        API.get('/bookings')
            .then((res) => setBookings(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, []);

    const changeStatus = async (id, status) => {
        try {
            await API.put(`/bookings/${id}/status`, { status });
            load();
        } catch {
            alert('Could not update status.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this booking?')) return;
        try {
            await API.delete(`/bookings/${id}`);
            load();
        } catch {
            alert('Could not delete.');
        }
    };

    const saveUpdate = async (values) => {
        await API.put(`/bookings/${editing._id}/status`, values);
        load();
    };

    return (
        <div>
            <div className="admin-head">
                <h2>Course Bookings</h2>
            </div>

            {loading ? (
                <p className="empty-text">Loading...</p>
            ) : bookings.length === 0 ? (
                <p className="empty-text">No bookings yet.</p>
            ) : (
                <div className="table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Booking</th>
                                <th>Student</th>
                                <th>Course</th>
                                <th>Start date</th>
                                <th>Payment</th>
                                <th>Message</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((b) => (
                                <tr key={b._id}>
                                    <td>
                                        <strong>{b._id.slice(-6).toUpperCase()}</strong>
                                        <br />
                                        <small>{new Date(b.createdAt).toLocaleDateString()}</small>
                                        {b.user && (
                                            <>
                                                <br />
                                                <small>Has account</small>
                                            </>
                                        )}
                                    </td>
                                    <td>
                                        {b.name}
                                        <br />
                                        <small>{b.phone}</small>
                                        {b.email && (
                                            <>
                                                <br />
                                                <small>{b.email}</small>
                                            </>
                                        )}
                                    </td>
                                    <td>
                                        {b.course?.name || 'Course removed'}
                                        {b.course?.fee && (
                                            <>
                                                <br />
                                                <small>₹{b.course.fee}</small>
                                            </>
                                        )}
                                    </td>
                                    <td>{b.preferredDate || '-'}</td>
                                    <td>
                                        {b.paymentScreenshot ? (
                                            <a
                                                href={imageUrl(b.paymentScreenshot)}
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
                                    <td className="wrap-cell">{b.note || '-'}</td>
                                    <td>
                                        <select
                                            className={`status-select ${b.status}`}
                                            value={b.status}
                                            onChange={(e) => changeStatus(b._id, e.target.value)}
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
                                                onClick={() => setEditing(b)}
                                                aria-label="Update booking"
                                                title="Update status and message"
                                            >
                                                <FiEdit2 />
                                            </button>
                                            <a
                                                className="action-btn wa"
                                                href={whatsappLink(b.phone, bookingMessage(b))}
                                                target="_blank"
                                                rel="noreferrer"
                                                aria-label="Send update on WhatsApp"
                                                title="Send update on WhatsApp"
                                            >
                                                <FaWhatsapp />
                                            </a>
                                            <button
                                                className="action-btn danger"
                                                onClick={() => handleDelete(b._id)}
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
                    title={`Booking ${editing._id.slice(-6).toUpperCase()}`}
                    hint="Save pannina student account irundha, My Bookings la update and notification save aagum."
                    fields={modalFields}
                    initial={{ status: editing.status, note: editing.note || '' }}
                    onSave={saveUpdate}
                    onClose={() => setEditing(null)}
                />
            )}
        </div>
    );
}