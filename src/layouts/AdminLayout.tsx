import React from 'react';
import { Outlet } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-gray-800 text-white p-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <a href="/admin/dashboard" className="hover:underline">
                Dashboard
              </a>
            </li>
            <li>
              <a href="/admin/settings" className="hover:underline">
                Settings
              </a>
            </li>
            <li>
              <a href="/logout" className="hover:underline">
                Logout
              </a>
            </li>
          </ul>
        </nav>
      </header>
      <main className="p-6 flex-grow">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
