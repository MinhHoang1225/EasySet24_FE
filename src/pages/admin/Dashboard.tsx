import React from 'react';

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard">
      <h2 className="text-xl font-semibold mb-4">Welcome to the Admin Dashboard</h2>
      <p>Manage users, settings, and more from here.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="bg-gray-100 p-4 rounded-lg">Total Users: 150</div>
        <div className="bg-gray-100 p-4 rounded-lg">Active Sessions: 20</div>
      </div>
    </div>
  );
};

export default Dashboard;
