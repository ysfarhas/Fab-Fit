import React, { useContext, useEffect } from 'react'
import { ShopContext } from '../context/ShopContext'
import {useSearchParams} from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'

const Verify = () => {
    const {navigate,token,setCartItems,backendUrl}=useContext(ShopContext)
    const [searchParams,setSearchParams]=useSearchParams()

    const success=searchParams.get('success')
    const orderId=searchParams.get('orderId')


    const verifyPayment=async()=>{
       try{
        if(!token){
            return null
        }
        const res=await axios.post(backendUrl + '/api/order/verifyStripe',{success,orderId},{headers:{token}})
        if(res.data.success){
            setCartItems([])
            navigate('/orders')
            toast.success(res.data.message)
        }else{
            navigate('/cart')
            toast.error(res.data.message)
        }
       }catch(error){
        toast.error(error.response.data.message)
       }
    }

    useEffect(()=>{
        verifyPayment()
    },[token])
  return (
    <div>
      
    </div>
  )
}

export default Verify
