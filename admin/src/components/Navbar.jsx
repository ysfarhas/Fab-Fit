import React from 'react';
import { assets } from '../assets/assets';

const Navbar = ({ setToken }) => {
  const handleLogout = () => {
    setToken('');
  };

  return (
    <div className='flex items-center justify-between px-[5%] py-2 bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-md'>
      <div className='flex items-center gap-3'>
        <img
          src={assets.logo}
          alt="Fab Fit Logo"
          className='w-16 h-16 object-contain' // 👈 Increased logo size here
        />
      </div>
      <button
        className='bg-white text-purple-600 px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm font-semibold hover:bg-gray-100 transition'
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
};

export default Navbar;
