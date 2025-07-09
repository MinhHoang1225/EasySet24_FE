import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register'
import AdminLayout from '../layouts/AdminLayout';
import UserLayout from '../layouts/UserLayout';
import Profile from '../pages/user/Profile';
import NotFound from '../pages/NotFound';
import Dashboard from '../pages/admin/Dashboard';
import Rooms from '../pages/admin/Rooms';
import App from '../App';
import LandingPage from '../pages/LandingPage';
import RoomDetailPage from '@/pages/user/RoomDetailPage';

const MainRouter = () => {
  return (
    <Routes>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="rooms" element={<Rooms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="user" element={<UserLayout />}>
        <Route path="profile" element={<Profile />} />
        <Route path="rooms/:id" element={<RoomDetailPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/" element={<Home />}></Route>
      
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register/>}/>

      <Route path="/home" element={<LandingPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRouter;
