import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Clock, CheckCircle } from 'lucide-react';

const Sidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-white shadow-md p-4 flex flex-col justify-between">

      {/* TOP SECTION */}
      <div>
        {/* LOGO */}
        <h2 className="text-2xl font-bold text-purple-600 mb-6">
          TaskFlow
        </h2>

        {/* USER INFO */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">
            N
          </div>
          <div>
            <p className="font-semibold text-gray-800">Hey, Natalija</p>
            <p className="text-sm text-gray-500">
              Let’s crush some tasks!
            </p>
          </div>
        </div>

        {/* PRODUCTIVITY */}
        <div className="mb-6">
          <p className="text-xs text-gray-500 mb-1 uppercase">
            Productivity
          </p>
          <div className="w-full h-2 bg-gray-200 rounded">
            <div className="h-2 bg-purple-500 rounded w-0"></div>
          </div>
          <p className="text-xs text-gray-400 mt-1">0%</p>
        </div>

        {/* NAVIGATION */}
        <nav className="flex flex-col gap-2">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded ${
                isActive
                  ? 'bg-purple-100 text-purple-600 font-semibold'
                  : 'text-gray-700 hover:bg-purple-50'
              }`
            }
          >
            <Home size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/pending"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded ${
                isActive
                  ? 'bg-purple-100 text-purple-600 font-semibold'
                  : 'text-gray-700 hover:bg-purple-50'
              }`
            }
          >
            <Clock size={18} />
            Pending Tasks
          </NavLink>

          <NavLink
            to="/completed"
            className={({ isActive }) =>
              `flex items-center gap-2 px-3 py-2 rounded ${
                isActive
                  ? 'bg-purple-100 text-purple-600 font-semibold'
                  : 'text-gray-700 hover:bg-purple-50'
              }`
            }
          >
            <CheckCircle size={18} />
            Completed Tasks
          </NavLink>
        </nav>
      </div>

      {/* PRO TIP + LINK */}
      <div className="bg-purple-50 p-3 rounded text-sm">
        <p className="font-semibold text-purple-600 mb-1">
          Pro Tip
        </p>

        <p className="text-gray-600 mb-2">
          Use keyboard shortcuts to boost productivity!
        </p>

        <a
          href="https://hexagondigitalservices.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-600 font-medium hover:underline text-sm"
        >
          Visit Hexagon Digital Services
        </a>
      </div>
    </div>
  );
};

export default Sidebar;
