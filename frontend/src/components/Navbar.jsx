import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, Zap, Settings } from 'lucide-react';

const Navbar = ({ user = {}, onLogout }) => {
  const menuref = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleMenuToggle = () => setMenuOpen((prev) => !prev);

  const handleLogout = () => {
    setMenuOpen(false);
    onLogout();
  };

  // Safe access to user properties
  const avatar = user?.avatar || null;
  const initial = user?.name?.[0]?.toUpperCase() || 'N';

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">

        {/* LEFT – LOGO */}
        <div
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => navigate('/')}
        >
          <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500 via-purple-500 to-indigo-500 shadow-lg">
            <Zap className="w-6 h-6 text-white" />
          </div>

          <span className="text-2xl font-extrabold bg-gradient-to-r from-fuchsia-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
            TaskFlow
          </span>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <button
            className="p-2 rounded-full hover:bg-purple-50"
            onClick={() => navigate('/profile')}
          >
            <Settings className="w-5 h-5 text-gray-600" />
          </button>

          <div ref={menuref} className="relative">
            <button
              onClick={handleMenuToggle}
              className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-purple-50"
            >
              <div className="w-9 h-9 rounded-full bg-purple-500 text-white flex items-center justify-center font-semibold overflow-hidden">
                {avatar ? (
                  <img
                    src={avatar}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  initial
                )}
              </div>

              <ChevronDown
                className={`w-4 h-4 transition ${menuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {menuOpen && (
              <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-lg border">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    navigate('/profile');
                  }}
                  className="w-full px-4 py-2 text-left hover:bg-purple-50 flex items-center gap-2"
                >
                  <Settings className="w-4 h-4" />
                  Profile Settings
                </button>

                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-left hover:bg-red-50 text-red-600 flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
