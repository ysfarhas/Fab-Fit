import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { useParams } from 'react-router-dom';
import { assets } from '../assets/assets';
import RelatedProduct from '../components/RelatedProduct';

const Product = () => {
  const {products,currency,addToCart} = useContext(ShopContext);
  const {productId} = useParams();
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');

  useEffect(() => {
    const fetchProductData = () => {
      const foundProduct = products.find(item => item._id.toString() === productId);
      console.log('Found product:', foundProduct);

      if (foundProduct) {
        setProductData(foundProduct);
        setImage(foundProduct.image[0]);
      }
    }

    fetchProductData();
  }, [productId, products]);

  if (!productData) {
    return <div>Loading...</div>;
  }

  return (
    <div className='pt-20 max-w-7xl mx-auto transition-opacity ease-in-out duration-500 opacity-100'>
      <div className='flex gap-12 sm:gap-16 flex-col sm:flex-row'>
        <div className='flex-1 flex flex-col-reverse sm:flex-row gap-4'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData.image.map((item, index) => (
              <img onClick={() => setImage(item)} 
                   key={index} 
                   src={item} 
                   alt='product' 
                   className='w-[24%] sm:w-full sm:mb-4 flex-shrink-0 cursor-pointer hover:opacity-80 transition-opacity rounded-lg'
              />
            ))}
          </div>
          <div className='w-full sm:w-[80%]'>
            <img src={image} alt="product" className='w-full h-auto rounded-lg shadow-sm'/>
          </div>
        </div>

        <div className='flex-1 px-4 sm:px-0'>
          <h1 className='text-3xl font-medium mb-4'>{productData.name}</h1>

          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_icon} alt="" className="w-3.5" />
            <img src={assets.star_dull_icon} alt="" className="w-3.5" />
            <p className='pl-2'>{122}</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 may-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item,index)=>(
                <button onClick={()=>setSize(item)} key={index} className={`border py-2 px-4 bg-gray-100 ${size === item ? 'border-black' : ''}`}>
                  <p>{item}</p>
                </button>
              ))}
            </div>
            <button onClick={()=>addToCart(productData._id,size)} className='bg-black text-white py-3 px-8 text-sm active:bg-gray-700'>ADD TO CART</button>
            <hr className='mt-8 sm:w-4/5' />

            <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
              <p>100% Original Products</p>
              <p>Cash on Delivery Available</p>
              <p>Easy 30 Days Returns</p>
            </div>
          </div>
        </div>

      </div>
      <div className='mt-20'>
          <div className='flex'>
            <b className='border px-5 py-3 text-sm'>Description</b>
            <p className='border px-5 py-3 text-sm'>Reviews (122)</p>

          </div>

          <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
            <p>An e-commerce website is an online platform that allows businesses to sell products or services to consumers. It typically involves a website where customers can browse products, add them to their shopping cart, and complete a purchase.</p>
            <p>Ecommernce is a global leader in e-commerce, providing a wide range of products and services to consumers around the world. It offers a user-friendly platform for customers to browse and purchase products from a variety of categories, including electronics, fashion, home goods, and more.</p>
          </div>

        </div>



        <RelatedProduct type={productData.type}/>

    </div>
  )
}

export default Product
