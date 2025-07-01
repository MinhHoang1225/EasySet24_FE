import React from 'react';

const Profile: React.FC = () => {
  return (
    <div className="profile">
      <h2 className="text-xl font-semibold mb-4">User Profile</h2>
      <div className="bg-gray-100 p-4 rounded-lg">
        <p>
          <strong>Name:</strong> Dady cool
        </p>
        <p>
          <strong>Email:</strong> omg@example.com
        </p>
        <button className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default Profile;
