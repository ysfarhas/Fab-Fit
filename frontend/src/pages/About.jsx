import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import Newsletter from '../components/Newsletter'

const About = () => {
  return (
    <div className='pt-20 max-w-7xl mx-auto'>
      <div className='text-2xl text-center '>
        <Title text1={'About'} text2={'Us'}/>
      

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} alt="about" className='w-full md:max-w-[450px]'/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600 '>
          <p>At Fab Fit, we believe that fashion is more than just clothing—it’s an expression of who you are. Our mission is to bring you trendy, stylish, and comfortable apparel that complements every personality and body type.
          Designed for the modern trendsetter, Fab Fit combines high-quality fabrics, bold designs, and perfect fits to ensure you look and feel your best. Whether you're dressing up for an occasion or keeping it casual, we have the perfect collection for you.</p>
          
          <b className='text-grap-800'>Our Mission</b>
          <p>Our mission is to preserve the traditions of the nomadic people and to share their stories with the world. We believe that stories are a powerful way to connect with others and to learn about different cultures and customs. By sharing these stories, we can help to build bridges between people and to promote understanding and respect for all cultures.</p>
        </div>
      </div>

      <div className='text-4xl py-4'>
          <Title text1={'WHY'} text2={'CHOOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality</b>
          <p className='text-gray-600'>We are committed to providing the highest quality products and services to our customers. Our products are made with the finest materials and our services are delivered with the utmost care and attention to detail.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience</b>
          <p className='text-gray-600'>At Fab Fit, we prioritize your convenience by offering a seamless shopping experience from start to finish. Our user-friendly website makes browsing effortless, secure payment options ensure hassle-free transactions, and our fast, reliable delivery brings your favorite styles straight to your doorstep. With easy returns, responsive customer support, and a smooth checkout process, we make fashion shopping simple, enjoyable, and stress-free—because looking great should always be effortless.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service</b>
          <p className='text-gray-600'>Exceptional customer service goes beyond just assistance—it's about creating a seamless, enjoyable, and stress-free shopping experience. From personalized recommendations to quick issue resolution, every interaction is handled with care and attention to detail. A dedicated support team ensures fast responses, smooth order processing, and hassle-free returns, making every step of the journey effortless. Because great fashion should always come with great service.</p>
        </div>
      </div>

      <Newsletter/>

      </div>
    </div>
  )
}

export default About
