import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import CartTotal from '../components/CartTotal';
import DeliveryAddressForm from '../components/DeliveryAddressForm';

const Cart = () => {
  const { products, currency, cartItems, navigate, removeFromCart } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [showDeliveryForm, setShowDeliveryForm] = useState(false);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item],
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems, products]);

  const handleAddressSelect = (addressData) => {
    console.log('Selected address:', addressData);
    // Handle the address data here
  };

  return (
    <div className='border-t pt-20'>
      <div className='text-2xl mb-3'>
        <Title text1={'Your'} text2={'Cart'} />
      </div>

      {/* Cart Items */}
      <div>
        {cartData.map((item, index) => {
          const productData = products?.find((product) => product._id === item._id);
          if (!productData) return null;

          return (
            <div
              key={index}
              className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr_0.5fr] items-center gap-4'
            >
              <div className='flex items-start gap-6'>
                <img src={productData.image[0]} alt="" className='w-16 sm:w-20' />
                <div>
                  <p className='text-sm sm:text-lg font-medium'>{productData.name}</p>
                  <p className='text-sm text-gray-500'>Size: {item.size}</p>
                  <p className='text-sm text-gray-500'>Quantity: {item.quantity}</p>
                </div>
              </div>
              <div className='text-center'>
                <p>{currency}{productData.price}</p>
              </div>
              <div className='text-right'>
                <p>{currency}{productData.price * item.quantity}</p>
              </div>
              <div className='text-right'>
                <button
                  onClick={() => removeFromCart(item._id, item.size)}
                  className='text-red-500 hover:underline text-sm'
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Proceed to Delivery Button */}
      {cartData.length > 0 && (
        <div className='flex justify-end '>
          <div className='w-full sm:w-[450px]'>
            <CartTotal />
            <div className='mt-6 flex justify-end'>
              <button
                onClick={() => navigate('place-order')}
                className='bg-black text-white px-6 py-2 rounded hover:bg-gray-800'
              >
                Proceed to Delivery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delivery Form */}
      {showDeliveryForm && (
        <div className='mt-8'>
          <DeliveryAddressForm onAddressSelect={handleAddressSelect} />
        </div>
      )}
    </div>
  )
}

export default Cart
