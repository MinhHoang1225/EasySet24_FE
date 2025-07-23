import React from 'react';

const Profile: React.FC = () => {
  return (
    <div className="profile">
      <h2 className="mb-4 text-xl font-semibold">User Profile</h2>
      <div className="p-4 bg-gray-100 rounded-lg">
        <p>
          <strong>Name:</strong> Dady cool
        </p>
        <p>
          <strong>Email:</strong> omg@example.com
        </p>
        <button className="px-4 py-2 mt-4 text-white bg-blue-500 rounded hover:bg-blue-600">
          Edit Profile
        </button>
      </div>
    </div>
    
  );
};

export default Profile;
