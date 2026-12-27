import { FiInfo } from 'react-icons/fi';
import './PaymentNotice.css';

export default function PaymentNotice() {
    return (
        <div className="pay-notice">
            <div className="container pay-notice-inner">
                <FiInfo />
                <span>
                    <strong>Online payment only.</strong> Cash on Delivery (COD) is not available.
                    Pay via UPI and upload the payment screenshot.
                    <small>ஆன்லைன் கட்டணம் மட்டுமே. கேஷ் ஆன் டெலிவரி (COD) இல்லை.</small>
                </span>
            </div>
        </div>
    );
}