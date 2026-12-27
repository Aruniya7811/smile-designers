import { useEffect, useState } from 'react';
import { BASE_URL } from '../api';
import './ServerStatus.css';

export default function ServerStatus() {
    const [waking, setWaking] = useState(false);

    useEffect(() => {
        let cancelled = false;

        const timer = setTimeout(() => {
            if (!cancelled) setWaking(true);
        }, 3000);

        fetch(`${BASE_URL}/`)
            .catch(() => { })
            .finally(() => {
                clearTimeout(timer);
                if (!cancelled) setWaking(false);
            });

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, []);

    if (!waking) return null;

    return (
        <div className="server-banner" role="status">
            <span className="server-spinner" />
            <span>
                Website is waking up, please wait a few seconds...
                <br />
                <small>வலைத்தளம் தயாராகிறது, சில வினாடிகள் காத்திருக்கவும்...</small>
            </span>
        </div>
    );
}