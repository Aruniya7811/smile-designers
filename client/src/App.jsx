import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RouteEffects from './components/RouteEffects';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ServerStatus from './components/ServerStatus';
import AnnouncementBar from './components/AnnouncementBar';
import HomeExtras from './components/HomeExtras';
import PaymentNotice from './components/PaymentNotice';
import DeveloperCredit from './components/DeveloperCredit';
import InstallPrompt from './components/InstallPrompt';
import Home from './pages/Home';
import Products from './pages/Products';
import Courses from './pages/Courses';
import Works from './pages/Works';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import MyOrders from './pages/MyOrders';
import MyBookings from './pages/MyBookings';
import Notifications from './pages/Notifications';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <>
      <RouteEffects />
      <ServerStatus />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Home />
                <HomeExtras />
              </>
            }
          />
          <Route path="/products" element={<Products />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/works" element={<Works />} />
          <Route
            path="/booking"
            element={
              <>
                <PaymentNotice />
                <Booking />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <Contact />
                <DeveloperCredit variant="card" />
              </>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/cart"
            element={
              <>
                <PaymentNotice />
                <Cart />
              </>
            }
          />
          <Route
            path="/checkout"
            element={
              <>
                <PaymentNotice />
                <Checkout />
              </>
            }
          />
          <Route path="/my-orders" element={<MyOrders />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <DeveloperCredit variant="strip" />
      <FloatingWhatsApp />
      <InstallPrompt />
    </>
  );
}