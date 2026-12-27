import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiTag, FiMonitor, FiCalendar } from 'react-icons/fi';
import API, { imageUrl } from '../api';
import './Pages.css';
import './Courses.css';

const seatInfo = (c) => {
  if (!(c.seats > 0)) return null;
  if (c.seatsLeft === 0) return { text: 'Course full', cls: 'full' };
  if (c.seatsLeft <= 5) return { text: `Only ${c.seatsLeft} seats left`, cls: 'low' };
  return { text: `${c.seatsLeft} seats left`, cls: '' };
};

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/courses')
      .then((res) => setCourses(res.data))
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <motion.section
        className="page-hero"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Our Courses</h1>
        <p>Learn the art of crafting with our expert-led courses</p>
      </motion.section>

      <section className="page-body">
        <div className="container">
          {loading ? (
            <p className="empty-text">Loading courses...</p>
          ) : courses.length === 0 ? (
            <p className="empty-text">No courses added yet.</p>
          ) : (
            <div className="grid grid-3">
              {courses.map((c, i) => {
                const seat = seatInfo(c);
                const full = seat?.cls === 'full';
                return (
                  <motion.div
                    key={c._id}
                    className="card"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.08 }}
                    whileHover={{ y: -8 }}
                  >
                    <div className="card-img tall">
                      <img src={imageUrl(c.image)} alt={c.name} loading="lazy" />
                      {seat && (
                        <span className={`seat-badge ${seat.cls}`}>{seat.text}</span>
                      )}
                    </div>
                    <div className="card-body">
                      <h3>{c.name}</h3>
                      {c.description && <p className="card-desc">{c.description}</p>}
                      <ul className="course-info">
                        <li><FiClock /> Duration: {c.duration}</li>
                        <li><FiTag /> Fee: ₹{c.fee}</li>
                        <li><FiMonitor /> {c.mode}</li>
                        {c.batchInfo && <li><FiCalendar /> {c.batchInfo}</li>}
                      </ul>
                      {full ? (
                        <Link to="/contact" className="btn btn-outline btn-block">
                          Ask about next batch
                        </Link>
                      ) : (
                        <Link
                          to={`/booking?course=${c._id}`}
                          className="btn btn-primary btn-block"
                        >
                          Register Now
                        </Link>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}