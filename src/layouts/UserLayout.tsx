import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';

const UserLayout: React.FC = () => {
  return (
    <>
      <Header></Header>
      <Outlet />
      <Footer></Footer> 
    </>
  );
};
export default UserLayout;
