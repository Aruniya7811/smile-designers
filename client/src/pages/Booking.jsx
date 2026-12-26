import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiUpload } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import API from '../api';
import { useAuth } from '../context/AuthContext';
import { WHATSAPP_NUMBER, UPI_ID, BUSINESS_NAME } from '../config';
import './Pages.css';
import './Cart.css';

export default function Booking() {
    const { user } = useAuth();
    const [searchParams] = useSearchParams();
    const [courses, setCourses] = useState([]);
    const [form, setForm] = useState({
        course: searchParams.get('course') || '',
        name: user?.name || '',
        phone: '',
        email: user?.email || '',
        preferredDate: '',
    });
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(null);

    useEffect(() => {
        API.get('/courses')
            .then((res) => setCourses(res.data))
            .catch(() => { });
    }, []);

    const selectedCourse = courses.find((c) => c._id === form.course);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFile = (e) => {
        const f = e.target.files[0];
        if (f) {
            setFile(f);
            setPreview(URL.createObjectURL(f));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!form.course) {
            return setError('Please select a course.');
        }
        if (!file) {
            return setError('Please upload your payment screenshot.');
        }

        const fd = new FormData();
        fd.append('course', form.course);
        fd.append('name', form.name);
        fd.append('phone', form.phone);
        fd.append('email', form.email);
        fd.append('preferredDate', form.preferredDate);
        fd.append('paymentScreenshot', file);

        setLoading(true);
        try {
            const { data } = await API.post('/bookings', fd);
            setDone({
                id: data._id,
                course: selectedCourse?.name || '',
                fee: selectedCourse?.fee || '',
                name: form.name,
                phone: form.phone,
                date: form.preferredDate,
            });
        } catch (err) {
            setError(err.response?.data?.message || 'Could not complete booking. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const whatsappLink = () => {
        const lines = [
            `Hi ${BUSINESS_NAME}, I registered for a course.`,
            `Booking ID: ${done.id.slice(-6).toUpperCase()}`,
            `Course: ${done.course}`,
            `Fee: Rs.${done.fee}`,
            `Name: ${done.name}`,
            `Phone: ${done.phone}`,
            done.date ? `Preferred start date: ${done.date}` : '',
            '',
            'Payment screenshot uploaded on the website.',
        ].filter((l) => l !== '');
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    };

    if (done) {
        return (
            <div className="page-body">
                <motion.div
                    className="success-card"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="success-icon"><FiCheck /></div>
                    <h2>Booking Received!</h2>
                    <p>Booking ID: <strong>{done.id.slice(-6).toUpperCase()}</strong></p>
                    <div className="bilingual">
                        <p>Your course registration has been received. We will verify your payment and confirm your seat shortly.</p>
                        <p>உங்கள் படிப்பு பதிவு பெறப்பட்டது. உங்கள் பணம் செலுத்தலை சரிபார்த்து விரைவில் உறுதிப்படுத்துவோம்.</p>
                    </div>
                    <div className="success-actions">
                        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-primary">
                            <FaWhatsapp /> Confirm on WhatsApp
                        </a>
                        <Link to="/courses" className="btn btn-outline">Back to Courses</Link>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <>
            <motion.section
                className="page-hero"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1>Course Booking</h1>
                <p>Reserve your seat and start learning with us</p>
            </motion.section>

            <section className="page-body">
                <div className="container">
                    <div className="cart-layout">
                        <form className="form-card" onSubmit={handleSubmit}>
                            <h3>Registration Details</h3>

                            {error && <div className="auth-error">{error}</div>}

                            <label className="form-label">Select course</label>
                            <select
                                className="form-input"
                                name="course"
                                value={form.course}
                                onChange={handleChange}
                                required
                            >
                                <option value="">-- Choose a course --</option>
                                {courses.map((c) => (
                                    <option key={c._id} value={c._id}>
                                        {c.name} (₹{c.fee})
                                    </option>
                                ))}
                            </select>

                            <label className="form-label">Full name</label>
                            <input
                                className="form-input"
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />

                            <label className="form-label">Phone number</label>
                            <input
                                className="form-input"
                                type="tel"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                required
                            />

                            <label className="form-label">Email (optional)</label>
                            <input
                                className="form-input"
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                            />

                            <label className="form-label">Preferred start date</label>
                            <input
                                className="form-input"
                                type="date"
                                name="preferredDate"
                                value={form.preferredDate}
                                onChange={handleChange}
                            />

                            <div className="pay-box">
                                {selectedCourse ? (
                                    <>
                                        Pay <strong>₹{selectedCourse.fee}</strong> via UPI to <strong>{UPI_ID}</strong>, then upload the screenshot below.
                                    </>
                                ) : (
                                    <>Select a course to see the fee. Pay via UPI to <strong>{UPI_ID}</strong> and upload the screenshot.</>
                                )}
                            </div>

                            <label className="upload-box">
                                <FiUpload /> {file ? file.name : 'Upload payment screenshot'}
                                <input type="file" accept="image/*" onChange={handleFile} />
                                {preview && <img className="upload-preview" src={preview} alt="Payment proof" />}
                            </label>

                            <button className="btn btn-primary btn-block" disabled={loading}>
                                {loading ? 'Submitting...' : 'Complete Booking'}
                            </button>
                        </form>

                        <div className="summary-card">
                            <h3>Course Summary</h3>
                            {selectedCourse ? (
                                <>
                                    <div className="summary-row">
                                        <span>Course</span>
                                        <span>{selectedCourse.name}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Duration</span>
                                        <span>{selectedCourse.duration}</span>
                                    </div>
                                    <div className="summary-row">
                                        <span>Mode</span>
                                        <span>{selectedCourse.mode}</span>
                                    </div>
                                    <div className="summary-row total">
                                        <span>Fee</span>
                                        <span>₹{selectedCourse.fee}</span>
                                    </div>
                                </>
                            ) : (
                                <p className="empty-text">Choose a course to see details.</p>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}