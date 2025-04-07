import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const BestSeller = () => {
    const {products} = useContext(ShopContext);
    const [bestseller,setBestseller] = useState([]);

    useEffect(()=>{
        const bestProduct = products.filter((item)=>item.bestSeller);
        setBestseller(bestProduct.slice(0,5));
    },[products]);  

  return (
    <div className='my-10'>
    <div className='text-center py-8 text-3xl'>
        <Title text1={'BEST'} text2={'SELLER'}/>
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600 mt-4'>
                Discover our newest  designs, blending timeless modesty with contemporary style. 
                Each piece is crafted to empower and inspire, offering comfort and elegance for every occasion.
        </p>
    </div>

    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6' >
        {bestseller.map((item,index)=>(
            <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
        ))}

    </div>
  
</div>
  )
}

export default BestSeller
