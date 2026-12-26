import { useEffect, useState } from 'react';
import { FiTrash2 } from 'react-icons/fi';
import API, { imageUrl } from '../api';

const statuses = ['Pending', 'Verified', 'Confirmed'];

export default function BookingsAdmin() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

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
            setBookings((prev) => prev.map((b) => (b._id === id ? { ...b, status } : b)));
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
                                <th>Status</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((b) => (
                                <tr key={b._id}>
                                    <td>
                                        <strong>{b._id.slice(-6).toUpperCase()}</strong>
                                        <br />
                                        <small>{new Date(b.createdAt).toLocaleDateString()}</small>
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
                                        <button
                                            className="action-btn danger"
                                            onClick={() => handleDelete(b._id)}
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