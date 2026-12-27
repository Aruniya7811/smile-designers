import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiSmartphone, FiCheckCircle, FiChevronDown } from 'react-icons/fi';
import InstallButton from './InstallButton';
import { useInstall } from '../context/InstallContext';
import './HomeExtras.css';

const steps = [
    {
        icon: <FiShoppingBag />,
        title: 'Choose',
        text: 'Pick your craft products or register for a class you like.',
    },
    {
        icon: <FiSmartphone />,
        title: 'Pay Online',
        text: 'Pay through UPI and upload your payment screenshot.',
    },
    {
        icon: <FiCheckCircle />,
        title: 'We Confirm',
        text: 'We verify your payment and confirm your order or class seat.',
    },
];

const faqs = [
    {
        q: 'How do I register for a class?',
        a: 'Open the Courses page, click Register Now, fill the booking form, pay online through UPI and upload the screenshot. We will confirm your seat after verifying the payment.',
    },
    {
        q: 'Are the classes online or offline?',
        a: 'Every course card shows its mode (Online, Offline or both), so you can choose what suits you.',
    },
    {
        q: 'How do I order products?',
        a: 'Add products to your cart, login, enter your delivery details, pay online through UPI and upload the screenshot. You can track the status anytime in My Orders.',
    },
    {
        q: 'Do you offer Cash on Delivery (COD)?',
        a: 'No. We accept online payments only (UPI). Please pay online and upload the payment screenshot while placing your order or booking your class.',
    },
    {
        q: 'Can I get a custom design made?',
        a: 'Yes! Share your idea through the Contact page or WhatsApp and we will create it as per your imagination.',
    },
];

export default function HomeExtras() {
    const [openIndex, setOpenIndex] = useState(0);
    const { installed } = useInstall();

    return (
        <>
            <section className="hx-section hx-alt">
                <div className="container">
                    <h2 className="hx-title">How It Works</h2>
                    <p className="hx-sub">Ordering or joining a class is just 3 simple steps.</p>

                    <div className="hx-steps">
                        {steps.map((s, i) => (
                            <motion.div
                                key={s.title}
                                className="hx-step"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ duration: 0.5, delay: i * 0.12 }}
                            >
                                <span className="hx-num">{i + 1}</span>
                                <span className="hx-icon">{s.icon}</span>
                                <h3>{s.title}</h3>
                                <p>{s.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="hx-section">
                <div className="container hx-faq-wrap">
                    <h2 className="hx-title">Frequently Asked Questions</h2>
                    <p className="hx-sub">Quick answers to common questions.</p>

                    {faqs.map((f, i) => {
                        const open = openIndex === i;
                        return (
                            <div key={f.q} className={open ? 'hx-faq open' : 'hx-faq'}>
                                <button
                                    className="hx-q"
                                    onClick={() => setOpenIndex(open ? -1 : i)}
                                    aria-expanded={open}
                                >
                                    {f.q}
                                    <FiChevronDown className="hx-chev" />
                                </button>
                                <AnimatePresence initial={false}>
                                    {open && (
                                        <motion.div
                                            className="hx-a"
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                        >
                                            <p>{f.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </section>

            {!installed && (
                <section className="hx-section hx-alt">
                    <div className="container">
                        <div className="hx-app">
                            <img src="/icon-192.png" alt="" />
                            <div>
                                <h3>Get the Smile Designer app</h3>
                                <p>
                                    Add it to your home screen for quick access to classes, products and your
                                    orders.
                                </p>
                            </div>
                            <InstallButton />
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}