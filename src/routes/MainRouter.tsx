import { Routes, Route } from 'react-router-dom';
import App from '../App';
import ProtectedRoute from './ProtectedRoute';
import { getAccessToken } from '@/lib/auth';

import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Register from '@/pages/Register';
import NotFound from '@/pages/NotFound';
import LandingPage from '@/pages/LandingPage';

import AdminLayout from '@/layouts/AdminLayout';
import UserLayout from '@/layouts/UserLayout';

import Dashboard from '@/pages/admin/Dashboard';
import Rooms from '@/pages/admin/Rooms';
import GuestPage from '@/pages/admin/Guest';

import BasicInfo from '@/pages/user/BasicInfo';
import RoomDetailPage from '@/pages/user/RoomDetailPage';
import BookingCheckout from '@/pages/user/BookingCheckout';
import ProfileLayout from "@/components/layout/ProfileLayout";
import FeedbackForm from '@/pages/user/ProfileFeedback';

const MainRouter = () => {
  const isAuthenticated = !!getAccessToken();

  return (
    <Routes>
      {/* Public routes with UserLayout */}
      <Route element={<UserLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/rooms/:id" element={<RoomDetailPage />} />
        <Route path="/bookings/:id" element={<BookingCheckout />} />
      </Route>

      {/* Public routes without UserLayout */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected user routes */}
      <Route
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <UserLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/user" element={<ProfileLayout />}>
          <Route path="profile" element={<BasicInfo />} />
          <Route path="feedback" element={<FeedbackForm />} />
        </Route>
      </Route>

      {/* Admin routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute isAuthenticated={isAuthenticated}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="rooms" element={<Rooms />} />
        <Route path="guests" element={<GuestPage />} />
      </Route>

      {/* Catch-all */}
      <Route path="/" element={<Home />}></Route>
      
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register/>}/>

      <Route path="/home" element={<LandingPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRouter;
