import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import Newsletter from '../components/Newsletter'


const Contact = () => {
  return (
    <div className='pt-20 max-w-7xl mx-auto'>
      <div className='text-center text-2xl '>
        <Title text1={'Contact'} text2={'Us'}/>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img src={assets.contact_img} alt="contact" className='w-full md:max-w-[450px]'/>
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-xl text-gray-600'>Our Store</p>
          <p className='text-gray-500'>Frazer Town <br /> Bengaluru, Karnataka</p>
          <p className='text-gray-500'>Tel: (+91) 8951345782  <br />Email :ysfarhas@gmail.com</p>
         
        </div>
      </div>

      <Newsletter/>


    </div>
  )
}

export default Contact
