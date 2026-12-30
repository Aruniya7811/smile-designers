import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const titles = {
    '/': 'Smile Designer | Aari Work Classes, Blouse Designing & Craft Products',
    '/products': 'Craft Products | Smile Designer',
    '/courses': 'Aari Work & Blouse Classes | Smile Designer',
    '/works': 'Completed Works | Smile Designer',
    '/booking': 'Course Booking | Smile Designer',
    '/contact': 'Contact Us | Smile Designer',
    '/login': 'Login | Smile Designer',
    '/register': 'Create Account | Smile Designer',
    '/cart': 'Your Cart | Smile Designer',
    '/checkout': 'Checkout | Smile Designer',
    '/my-orders': 'My Orders | Smile Designer',
    '/my-bookings': 'My Bookings | Smile Designer',
    '/notifications': 'Notifications | Smile Designer',
    '/admin': 'Admin Panel | Smile Designer',
};

export default function RouteEffects() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        document.title = titles[pathname] || 'Smile Designer';
    }, [pathname]);

    return null;
}