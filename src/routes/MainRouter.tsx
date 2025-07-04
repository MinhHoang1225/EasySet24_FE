import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import Login from '../pages/Login';
import Regiser from '../pages/Register'
import AdminLayout from '../layouts/AdminLayout';
import UserLayout from '../layouts/UserLayout';
import Profile from '../pages/user/Profile';
import NotFound from '../pages/NotFound';
import Dashboard from '../pages/admin/Dashboard';
import App from '../App';

const MainRouter = () => {
  return (
    <Routes>
      <Route path="admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="user" element={<UserLayout />}>
        <Route path="profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/" element={<Home />}></Route>
      
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Regiser/>}/>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRouter;
