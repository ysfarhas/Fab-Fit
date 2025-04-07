import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'



const Footer = () => {
    const navigate = useNavigate();
  
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
        <div>
          <img src={assets.logo} alt="logo" className='w-32 mb-5'/>
          <p className='w-full md:w-2/3 text-gray-600'>Our mission is to provide the best shopping experience for our customers</p>
        </div>
        <div>
            <p className='text-xl font-medium mb-5'>COMPANY</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>
                <button 
              onClick={() => navigate('/')} 
              className="font-semibold text-sm md:text-base uppercase tracking-wider hover:text-blue-600 transition-colors duration-300"
            >
              home
            </button></li>
                <li><button 
              onClick={() => navigate('/about')} 
              className="font-semibold text-sm md:text-base uppercase tracking-wider hover:text-blue-600 transition-colors duration-300"
            >
              about
            </button></li>
                <li><button 
              onClick={() => navigate('/orders')} 
              className="font-semibold text-sm md:text-base uppercase tracking-wider hover:text-blue-600 transition-colors duration-300"
            >
              My orders
            </button></li>
                <li>Policy Privacy</li>
            </ul>
        </div>

        <div>
            <p className=' text-xl font-medium mb-5'>GET IN TOUCH</p>
            <ul className='flex flex-col gap-1 text-gray-600'>
                <li>+91 8951345782</li>
                <li>ysfarhas@gmail.com</li>
            </ul>
        </div>
      </div>
      <div>
        <hr />
        <p className='py-5 text-sm text-center'> Copyright &copy; 2025 All rights reserved</p>
      </div>
    </div>
  )
}

export default Footer
