import React from 'react'
import { useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col sm:flex-row border border-gray-400">
      {/* Hero Left Side */}
      <div className="w-full sm:w-1/2 flex items-center justify-center py-12 sm:py-16 px-6 sm:px-10">
        <div className="text-[#414141] max-w-md">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 md:w-11 h-[2px] bg-[#414141]"></div>
            <p className="font-medium text-sm md:text-base uppercase tracking-wider">Our Bestsellers</p>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-tight sm:leading-snug prata-regular mb-4">Latest Arrival</h1>
          
          <div className="flex items-center gap-2 mt-6">
            <button 
              onClick={() => navigate('/collection')} 
              className="font-semibold text-sm md:text-base uppercase tracking-wider hover:text-blue-600 transition-colors duration-300"
            >
              Shop Now
            </button>
            <div className="w-8 md:w-11 h-[1px] bg-[#414141]"></div>
          </div>
        </div>
      </div>

      {/* Hero Right Side */}
      <div className="w-full sm:w-1/2">
        <img src={assets.hero_img} className='w-full h-full object-cover' alt="Latest Arrival" />
      </div>
    </div>
  )
}

export default Hero