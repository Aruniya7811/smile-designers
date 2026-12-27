import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import { useInstall } from '../context/InstallContext';
import './InstallPrompt.css';

export default function InstallPrompt() {
    const { pathname } = useLocation();
    const { canInstall, installed, install } = useInstall();
    const [hidden, setHidden] = useState(() => {
        try {
            return localStorage.getItem('hideInstall') === '1';
        } catch {
            return false;
        }
    });

    if (!canInstall || installed || hidden || pathname.startsWith('/admin')) return null;

    const dismiss = () => {
        try {
            localStorage.setItem('hideInstall', '1');
        } catch {
            // ignore
        }
        setHidden(true);
    };

    return (
        <div className="install-card" role="dialog" aria-label="Install app">
            <img src="/icon-192.png" alt="" />
            <div className="install-text">
                <strong>Install Smile Designer</strong>
                Add to your home screen for quick access
            </div>
            <button className="btn btn-primary install-btn" onClick={install}>
                Install
            </button>
            <button className="install-close" onClick={dismiss} aria-label="Not now">
                <FiX />
            </button>
        </div>
    );
}