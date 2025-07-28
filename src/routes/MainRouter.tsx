import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';

import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import NotFound from '@/pages/NotFound';
import LandingPage from '@/pages/LandingPage';

import AdminLayout from '@/layouts/AdminLayout';
import UserLayout from '@/layouts/UserLayout';

import Dashboard from '@/pages/admin/Dashboard';
import Rooms from '@/pages/admin/Rooms';
import BookingPage from '@/pages/admin/Booking';

import User from '@/pages/admin/User';
import HotelRoomFilter from '@/pages/user/HotelRoomFilter';
import Profile from '@/pages/user/Profile';
import RoomDetailPage from '@/pages/user/RoomDetailPage';
import BookingCheckout from '@/pages/user/BookingCheckout';
import FeedbackForm from '@/pages/user/ProfileFeedback';
import AccountSecuritySettings from '@/pages/user/ChangeEmailModal';
import PaymentConfirmed from '@/pages/user/paymentConfirmed';
import PaymentInfo from '@/components/common/PaymentInfo';

const MainRouter = () => {
  return (
    <Routes>
      {/* Public routes with UserLayout */}
      <Route element={<UserLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/rooms/:id" element={<RoomDetailPage />} />
        <Route path="/rooms" element={<HotelRoomFilter />}></Route>
      </Route>

      {/* Public routes without layout */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected user routes */}
      <Route
        element={
          <ProtectedRoute roles={['user']}>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/bookings/:id" element={<BookingCheckout />} />
        <Route path="/payment-confirmed/:booking_id" element={<PaymentConfirmed />} />
        <Route path="/user/profile" element={<Profile />} />
        <Route path="/profile/feedback" element={<FeedbackForm />} />
        <Route path="/settings" element={<AccountSecuritySettings />} />
        <Route path="/user/payment/:booking_id" element={<PaymentInfo />} />
      </Route>

      {/* Protected admin routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute roles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="rooms" element={<Rooms />} />
        <Route path="bookings" element={<BookingPage />} />
        <Route path="users" element={<User />} />
      </Route>

      {/* Catch-all */}
      <Route path="/" element={<Home />}></Route>

      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />

      <Route path="/home" element={<LandingPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRouter;
