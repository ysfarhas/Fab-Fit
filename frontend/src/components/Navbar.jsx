import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { Link, NavLink } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';

const Navbar = () => {
  const [visible, setVisible] = useState(false);
  const { setShowSearch, showSearch, getCartCount, token, setToken, setCartItems, navigate } = useContext(ShopContext);

  const logout = () => {
    navigate('/login');
    setToken('');
    localStorage.removeItem('token');
    setCartItems({});
    toast.success('Logged out successfully');
  };

  const handleSearch = () => {
    navigate('/collection');
    setShowSearch(!showSearch);
  };

  return (
    <div className='fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-pink-500 to-purple-600 shadow-md text-white'>
      <div className='flex items-center justify-between py-4 px-6 max-w-7xl mx-auto font-medium'>
        <img
          src={assets.logo}
          alt="logo"
          className='w-28 hover:opacity-80 transition-opacity'
        />

        <ul className='hidden sm:flex gap-8 text-sm text-white'>
          <NavLink to='/' className={({ isActive }) =>
            `flex flex-col items-center gap-1 hover:text-gray-200 transition-colors ${isActive ? 'text-yellow-300' : ''}`}>
            <p>HOME</p>
            <div className='h-[2px] w-0 group-hover:w-full bg-yellow-300 transition-all duration-300' />
          </NavLink>
          <NavLink to='/collection' className={({ isActive }) =>
            `flex flex-col items-center gap-1 hover:text-gray-200 transition-colors ${isActive ? 'text-yellow-300' : ''}`}>
            <p>COLLECTION</p>
            <div className='h-[2px] w-0 group-hover:w-full bg-yellow-300 transition-all duration-300' />
          </NavLink>
          <NavLink to='/about' className={({ isActive }) =>
            `flex flex-col items-center gap-1 hover:text-gray-200 transition-colors ${isActive ? 'text-yellow-300' : ''}`}>
            <p>ABOUT</p>
            <div className='h-[2px] w-0 group-hover:w-full bg-yellow-300 transition-all duration-300' />
          </NavLink>
          <NavLink to='/contact' className={({ isActive }) =>
            `flex flex-col items-center gap-1 hover:text-gray-200 transition-colors ${isActive ? 'text-yellow-300' : ''}`}>
            <p>CONTACT</p>
            <div className='h-[2px] w-0 group-hover:w-full bg-yellow-300 transition-all duration-300' />
          </NavLink>
        </ul>

        <div className='flex items-center gap-8'>
          <img onClick={handleSearch} src={assets.search_icon} alt="search" className='w-5 cursor-pointer hover:opacity-60 transition-opacity' />

          <div className='group relative'>
            <img onClick={() => token ? null : navigate('/login')} src={assets.profile_icon} alt="profile"
              className='w-5 cursor-pointer hover:opacity-60 transition-opacity' />
            <div className='invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute dropdown-menu right-0 pt-4 transition-all duration-300'>
              {token &&
                <div className='flex flex-col w-48 py-3 px-4 bg-white text-black rounded-lg shadow-lg border border-gray-100'>
                  <p onClick={() => navigate('/orders')} className='cursor-pointer hover:bg-gray-50 py-2 px-3 rounded-md transition-colors'>Orders</p>
                  <p onClick={logout} className='cursor-pointer hover:bg-gray-50 py-2 px-3 rounded-md transition-colors text-red-500 hover:text-red-600'>Logout</p>
                </div>}
            </div>
          </div>

          <Link to='/cart' className='relative hover:opacity-60 transition-opacity'>
            <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
            <p className='absolute right-[-8px] bottom-[-8px] w-5 h-5 flex items-center justify-center bg-white text-black rounded-full text-xs'>{getCartCount()}</p>
          </Link>

          <img onClick={() => setVisible(!visible)} src={assets.menu_icon} alt=""
            className='w-5 cursor-pointer sm:hidden hover:opacity-60 transition-opacity' />
        </div>

        {/* Mobile Menu */}
        <div className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className={`absolute top-0 right-0 bottom-0 w-64 bg-white transition-transform duration-300 ${visible ? 'translate-x-0' : 'translate-x-full'}`}>
            <div className='flex flex-col text-gray-600'>
              <div onClick={() => { setVisible(false) }} className='flex items-center gap-4 p-4 border-b'>
                <img src={assets.dropdown_icon} alt="" className='h-4 rotate-180' />
                <p className='font-medium'>Close Menu</p>
              </div>

              <NavLink onClick={() => { setVisible(false) }}
                className={({ isActive }) => `py-3 px-6 hover:bg-gray-50 transition-colors ${isActive ? 'text-black font-medium' : ''}`}
                to='/'>HOME</NavLink>
              <NavLink onClick={() => { setVisible(false) }}
                className={({ isActive }) => `py-3 px-6 hover:bg-gray-50 transition-colors ${isActive ? 'text-black font-medium' : ''}`}
                to='/collection'>COLLECTION</NavLink>
              <NavLink onClick={() => { setVisible(false) }}
                className={({ isActive }) => `py-3 px-6 hover:bg-gray-50 transition-colors ${isActive ? 'text-black font-medium' : ''}`}
                to='/about'>ABOUT</NavLink>
              <NavLink onClick={() => { setVisible(false) }}
                className={({ isActive }) => `py-3 px-6 hover:bg-gray-50 transition-colors ${isActive ? 'text-black font-medium' : ''}`}
                to='/contact'>CONTACT</NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
