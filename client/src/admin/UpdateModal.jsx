import { useState } from 'react';
import { createPortal } from 'react-dom';
import { FiX } from 'react-icons/fi';
import './UpdateModal.css';

export default function UpdateModal({ title, hint, fields, initial, onSave, onClose }) {
    const [values, setValues] = useState(initial);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSaving(true);
        try {
            await onSave(values);
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Could not save. Please try again.');
            setSaving(false);
        }
    };

    return createPortal(
        <div className="um-backdrop" onClick={onClose}>
            <form
                className="um-box"
                onSubmit={handleSubmit}
                onClick={(e) => e.stopPropagation()}
            >
                <button type="button" className="um-close" onClick={onClose} aria-label="Close">
                    <FiX />
                </button>

                <h3>{title}</h3>
                {hint && <p className="um-hint">{hint}</p>}
                {error && <div className="auth-error">{error}</div>}

                {fields.map((f) => (
                    <div key={f.name}>
                        <label className="form-label">{f.label}</label>
                        {f.type === 'select' ? (
                            <select
                                className="form-input"
                                name={f.name}
                                value={values[f.name]}
                                onChange={handleChange}
                            >
                                {f.options.map((o) => (
                                    <option key={o} value={o}>
                                        {o}
                                    </option>
                                ))}
                            </select>
                        ) : f.type === 'textarea' ? (
                            <textarea
                                className="form-textarea"
                                name={f.name}
                                value={values[f.name]}
                                onChange={handleChange}
                                placeholder={f.placeholder || ''}
                            />
                        ) : (
                            <input
                                className="form-input"
                                name={f.name}
                                value={values[f.name]}
                                onChange={handleChange}
                                placeholder={f.placeholder || ''}
                            />
                        )}
                    </div>
                ))}

                <div className="form-actions">
                    <button className="btn btn-primary" disabled={saving}>
                        {saving ? 'Saving...' : 'Save & notify customer'}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={onClose}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>,
        document.body
    );
}