import { FiDownload } from 'react-icons/fi';
import { useInstall } from '../context/InstallContext';
import './InstallButton.css';

export default function InstallButton({ variant = 'primary' }) {
    const { installed, install } = useInstall();

    // App already install aagi irundha button kaattaadhu
    if (installed) return null;

    if (variant === 'row') {
        return (
            <button className="ms-row" onClick={install}>
                <FiDownload /> Install App
            </button>
        );
    }

    return (
        <button
            className={variant === 'outline' ? 'btn btn-outline install-trigger' : 'btn btn-primary install-trigger'}
            onClick={install}
        >
            <FiDownload /> Install App
        </button>
    );
}