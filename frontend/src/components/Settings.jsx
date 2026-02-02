// src/components/Settings.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaUser, FaLock, FaSave } from "react-icons/fa";

const Settings = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("Natalija");
  const [email, setEmail] = useState("natalija@test.com");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Back to Dashboard */}
      <button
        onClick={() => navigate("/")}
        className="flex items-center text-purple-500 font-medium mb-6 hover:underline"
      >
        <FaArrowLeft className="mr-2 w-4 h-4" />
        Back to Dashboard
      </button>

      {/* Account Settings Header */}
      <div className="flex items-center space-x-3 mb-1">
        <div className="bg-purple-500 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold">
          N
        </div>
        <h2 className="text-2xl font-bold">Account Settings</h2>
      </div>
      <p className="text-gray-500 mb-6">
        Manage your profile and security settings
      </p>

      {/* Personal Information */}
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-3">
          <FaUser className="text-purple-500 w-5 h-5" />
          <span className="font-semibold text-lg">Personal Information</span>
        </div>
        <div className="space-y-3">
          <div className="flex flex-col">
            <label className="text-gray-500 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-gray-500 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button className="flex items-center justify-center mt-2 px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors">
            <FaSave className="mr-2" />
            Save Changes
          </button>
        </div>
      </div>

      {/* Security */}
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-3">
          <FaLock className="text-purple-500 w-5 h-5" />
          <span className="font-semibold text-lg">Security</span>
        </div>
        <div className="space-y-3">
          <div className="flex flex-col">
            <label className="text-gray-500 mb-1">Current Password</label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-gray-500 mb-1">New Password</label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-gray-500 mb-1">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <button className="flex items-center justify-center mt-2 px-4 py-2 bg-purple-500 text-white rounded-md hover:bg-purple-600 transition-colors">
            <FaSave className="mr-2" />
            Change Password
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="mt-6 border-t pt-4">
        <h3 className="text-red-600 font-semibold mb-2">Danger Zone</h3>
        <button
          onClick={() => alert("Logged out")}
          className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Settings;
