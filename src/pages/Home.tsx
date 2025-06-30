import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <h1 className="text-4xl font-bold mb-4">Welcome to the Application</h1>
      <p className="text-lg mb-6">Please log in to access your account!</p>
      <div className="space-x-4">
        <a href="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Login
        </a>
        <a href="/signup" className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
          Sign Up
        </a>
      </div>
    </div>
  );
};

export default Home;
