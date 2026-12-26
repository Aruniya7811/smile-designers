import { useEffect, useState } from 'react';
import API from '../api';

export default function UsersAdmin() {
    const [users, setUsers] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.allSettled([API.get('/auth/users'), API.get('/bookings')])
            .then(([u, b]) => {
                if (u.status === 'fulfilled') setUsers(u.value.data);
                if (b.status === 'fulfilled') setBookings(b.value.data);
            })
            .finally(() => setLoading(false));
    }, []);

    const coursesFor = (user) => {
        const names = bookings
            .filter(
                (b) =>
                    (b.email && user.email && b.email.toLowerCase() === user.email.toLowerCase()) ||
                    (b.phone && user.phone && b.phone === user.phone)
            )
            .map((b) => b.course?.name)
            .filter(Boolean);
        return [...new Set(names)];
    };

    return (
        <div>
            <div className="admin-head">
                <h2>Registered Users ({users.length})</h2>
            </div>

            {loading ? (
                <p className="empty-text">Loading...</p>
            ) : users.length === 0 ? (
                <p className="empty-text">No users yet.</p>
            ) : (
                <div className="table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Role</th>
                                <th>Courses joined</th>
                                <th>Joined on</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map((u) => {
                                const courses = coursesFor(u);
                                return (
                                    <tr key={u._id}>
                                        <td>{u.name}</td>
                                        <td>{u.email}</td>
                                        <td>{u.phone || '-'}</td>
                                        <td>
                                            <span className={u.role === 'admin' ? 'badge admin' : 'badge'}>
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="wrap-cell">
                                            {courses.length ? courses.join(', ') : '-'}
                                        </td>
                                        <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}