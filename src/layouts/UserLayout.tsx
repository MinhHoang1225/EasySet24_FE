import React from 'react';
import { Outlet } from 'react-router-dom';

const UserLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-2xl font-bold">User Portal</h1>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <a href="/user/profile" className="hover:underline">
                Profile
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

export default UserLayout;
