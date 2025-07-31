import React, { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { getCurrentUser, removeAuthData } from '@/lib/auth';
import { UserData } from '@/types/auth';
import Sidebar from './profile/Sidebar';
import { logout } from '@/services/auth';

const ProfileLayout: React.FC = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      navigate('/login');
    } else {
      setUser(currentUser);
    }
  }, []);

  const handleLogout = async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      try {
        await logout(refreshToken);
      } catch (error) {
        console.error('Logout API failed:', error);
      }
    }

    removeAuthData();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-[#F9F9F9]">
      <Sidebar user={user} currentPath={location.pathname} onLogout={handleLogout} />
      <main className="flex-1 p-6 mr-[100px]">
        <Outlet context={{ user, setUser }} />
      </main>
    </div>
  );
};

export default ProfileLayout;
