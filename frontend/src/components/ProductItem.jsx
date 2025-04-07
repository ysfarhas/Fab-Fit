import React from 'react'
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';

const ProductItem = ({id, image, name, price}) => {
  const {currency} = useContext(ShopContext);
  return (
    <Link to={`/product/${id}`} className='group block text-gray-700 cursor-pointer'>
      <div className='aspect-[3/4] overflow-hidden bg-gray-100 mb-4'>
        <img 
          className='w-full h-full object-cover object-center hover:scale-110 transition-transform duration-500 ease-in-out' 
          src={image[0]} 
          alt={name}
          loading="lazy"
        />
      </div>
      <div className='px-1'>
        <h3 className='text-sm font-medium text-gray-900 truncate mb-1'>{name}</h3>
        <p className='text-sm font-semibold text-gray-900'>
          {currency} {price.toFixed(2)}
        </p>
      </div>
    </Link>
  )
}

export default ProductItem
