import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const UserLayout: React.FC = () => {
  return (
    <div className="font-poppins min-h-screen flex flex-col bg-neutral-100">
      <Header></Header>
      <main className="p-9 flex-grow">
        <Outlet />
      </main>
      <Footer></Footer>
    </div>
  );
};

export default UserLayout;
