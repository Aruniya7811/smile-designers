import { useEffect, useState } from 'react';
import { FiTrash2, FiPhone, FiMail } from 'react-icons/fi';
import API from '../api';

export default function MessagesAdmin() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        API.get('/contact')
            .then((res) => setMessages(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this message?')) return;
        try {
            await API.delete(`/contact/${id}`);
            load();
        } catch {
            alert('Could not delete.');
        }
    };

    return (
        <div>
            <div className="admin-head">
                <h2>Messages</h2>
            </div>

            {loading ? (
                <p className="empty-text">Loading...</p>
            ) : messages.length === 0 ? (
                <p className="empty-text">No messages yet.</p>
            ) : (
                messages.map((m) => (
                    <div className="msg-card" key={m._id}>
                        <div className="msg-top">
                            <div>
                                <h4>{m.name}</h4>
                                <small>{new Date(m.createdAt).toLocaleString()}</small>
                            </div>
                            <button
                                className="action-btn danger"
                                onClick={() => handleDelete(m._id)}
                                aria-label="Delete"
                            >
                                <FiTrash2 />
                            </button>
                        </div>
                        <p className="msg-text">{m.message}</p>
                        <div className="msg-contact">
                            <span>
                                <FiMail /> {m.email}
                            </span>
                            {m.phone && (
                                <span>
                                    <FiPhone /> {m.phone}
                                </span>
                            )}
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}