import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { backendUrl, currency } from '../App';
import { toast } from 'react-toastify';

const list = ({token}) => {

  const [list,setList]=useState([]);
  const fetchList=async()=>{
    try {
      const res=await axios.get(backendUrl + "/api/product/list");
      console.log(res.data);
      if(res.data.success){
        setList(res.data.products);
      }else{
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    }
  }

  const removeProduct=async(id)=>{
    try {
      const res=await axios.post(backendUrl + '/api/product/remove',{id},{headers:{token}});
      if(res.data.success){
        toast.success(res.data.message);
        await fetchList();
      }else{
        toast.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || error.message);
    }
  }

  useEffect(()=>{
    fetchList();
  },[])


  return (
    <>
      <p className='mb-2'>All Products List</p>
      <div className='flex flex-col gap-2'>
        <div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b className='text-center'>Action</b>
        </div>

        {list.map((item,index)=>(
          <div key={index} className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] gap-2 items-center py-1 px-2 border bg-gray-50 text-sm'>
            <img src={item.image[0]} alt="product" className='w-12 ' />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>{currency}{item.price}</p>
            <button onClick={()=>removeProduct(item._id)} className='text-right md:text-center cursor-pointer text-lg text-white bg-red-500 rounded-md p-1'>Delete</button>
          </div>
        ))}

      </div>

    </>
  )
}

export default list
