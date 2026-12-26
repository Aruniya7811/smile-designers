import { useEffect, useState } from 'react';
import { FiEdit2, FiTrash2, FiPlus } from 'react-icons/fi';
import API, { imageUrl } from '../api';

export default function ResourceManager({
    title,
    endpoint,
    fields,
    columns,
    nameKey = 'name',
    imageRequired = true,
}) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [values, setValues] = useState({});
    const [file, setFile] = useState(null);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const load = () => {
        API.get(endpoint)
            .then((res) => setItems(res.data))
            .catch(() => { })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        load();
    }, [endpoint]);

    const openAdd = () => {
        const v = {};
        fields.forEach((f) => {
            v[f.name] = f.defaultValue ?? '';
        });
        setValues(v);
        setEditing(null);
        setFile(null);
        setError('');
        setShowForm(true);
    };

    const openEdit = (item) => {
        const v = {};
        fields.forEach((f) => {
            v[f.name] = item[f.name] ?? '';
        });
        setValues(v);
        setEditing(item);
        setFile(null);
        setError('');
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleChange = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!editing && imageRequired && !file) {
            return setError('Please choose an image.');
        }

        const fd = new FormData();
        fields.forEach((f) => fd.append(f.name, values[f.name]));
        if (file) fd.append('image', file);

        setSaving(true);
        try {
            if (editing) {
                await API.put(`${endpoint}/${editing._id}`, fd);
            } else {
                await API.post(endpoint, fd);
            }
            setShowForm(false);
            setEditing(null);
            load();
        } catch (err) {
            setError(err.response?.data?.message || 'Could not save. Please try again.');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async (item) => {
        if (!window.confirm(`Delete "${item[nameKey]}"?`)) return;
        try {
            await API.delete(`${endpoint}/${item._id}`);
            load();
        } catch (err) {
            alert(err.response?.data?.message || 'Could not delete.');
        }
    };

    return (
        <div>
            <div className="admin-head">
                <h2>{title}</h2>
                {!showForm && (
                    <button className="btn btn-primary" onClick={openAdd}>
                        <FiPlus /> Add New
                    </button>
                )}
            </div>

            {showForm && (
                <form className="form-card admin-form" onSubmit={handleSubmit}>
                    <h3>{editing ? 'Edit' : 'Add New'}</h3>
                    {error && <div className="auth-error">{error}</div>}

                    <div className="form-grid">
                        {fields.map((f) => (
                            <div key={f.name} className={f.type === 'textarea' ? 'full' : ''}>
                                <label className="form-label">{f.label}</label>
                                {f.type === 'textarea' ? (
                                    <textarea
                                        className="form-textarea"
                                        name={f.name}
                                        value={values[f.name]}
                                        onChange={handleChange}
                                        required={f.required}
                                    />
                                ) : f.type === 'select' ? (
                                    <select
                                        className="form-input"
                                        name={f.name}
                                        value={values[f.name]}
                                        onChange={handleChange}
                                        required={f.required}
                                    >
                                        <option value="">-- Select --</option>
                                        {f.options.map((o) => (
                                            <option key={o} value={o}>
                                                {o}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        className="form-input"
                                        type={f.type || 'text'}
                                        name={f.name}
                                        value={values[f.name]}
                                        onChange={handleChange}
                                        required={f.required}
                                        placeholder={f.placeholder || ''}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    <label className="form-label">
                        Image {editing ? '(leave empty to keep current image)' : ''}
                    </label>
                    <input
                        className="form-input"
                        type="file"
                        accept="image/*"
                        onChange={(e) => setFile(e.target.files[0])}
                    />
                    {(file || editing?.image) && (
                        <img
                            className="upload-preview"
                            style={{ marginBottom: 16 }}
                            src={file ? URL.createObjectURL(file) : imageUrl(editing.image)}
                            alt="Preview"
                        />
                    )}

                    <div className="form-actions">
                        <button className="btn btn-primary" disabled={saving}>
                            {saving ? 'Saving...' : editing ? 'Update' : 'Add'}
                        </button>
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => setShowForm(false)}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            {loading ? (
                <p className="empty-text">Loading...</p>
            ) : items.length === 0 ? (
                <p className="empty-text">Nothing added yet. Click "Add New" to start.</p>
            ) : (
                <div className="table-wrap">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                {columns.map((c) => (
                                    <th key={c.label}>{c.label}</th>
                                ))}
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map((item) => (
                                <tr key={item._id}>
                                    <td>
                                        {item.image && (
                                            <img className="thumb" src={imageUrl(item.image)} alt="" />
                                        )}
                                    </td>
                                    {columns.map((c) => (
                                        <td key={c.label}>{c.render(item)}</td>
                                    ))}
                                    <td>
                                        <div className="row-actions">
                                            <button
                                                className="action-btn"
                                                onClick={() => openEdit(item)}
                                                aria-label="Edit"
                                            >
                                                <FiEdit2 />
                                            </button>
                                            <button
                                                className="action-btn danger"
                                                onClick={() => handleDelete(item)}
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
        </div>
    );
}