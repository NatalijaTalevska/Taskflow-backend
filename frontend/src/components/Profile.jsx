// src/components/Profile.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();

  // password state (added)
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const passwordsMismatch =
    newPassword && confirmPassword && newPassword !== confirmPassword;

  return (
    <div>
      {/* Back to Dashboard */}
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center text-sm text-gray-500 hover:text-purple-600 mb-4"
      >
        ← Back to Dashboard
      </button>

      {/* Header with avatar */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-12 h-12 rounded-full bg-purple-600 text-white flex items-center justify-center font-bold text-lg">
          N
        </div>
        <div>
          <h2 className="text-xl font-bold">Account Settings</h2>
          <p className="text-sm text-gray-500">
            Manage your profile and security settings
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
        {/* Personal Info */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold mb-4">Personal Information</h3>

          <div className="space-y-3">
            <input
              type="text"
              value="Natalija"
              disabled
              className="w-full px-4 py-2 border rounded-md bg-gray-50"
            />
            <input
              type="email"
              value="natalija@test.com"
              disabled
              className="w-full px-4 py-2 border rounded-md bg-gray-50"
            />
          </div>

          <button className="mt-4 w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700">
            Save Changes
          </button>
        </div>

        {/* Security */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="font-semibold mb-4">Security</h3>

          <div className="space-y-3">
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-md"
            />

            {passwordsMismatch && (
              <p className="text-sm text-red-500">
                Passwords do not match
              </p>
            )}
          </div>

          <button
            disabled={passwordsMismatch}
            className={`mt-4 w-full py-2 rounded-md text-white ${
              passwordsMismatch
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-purple-600 hover:bg-purple-700'
            }`}
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
