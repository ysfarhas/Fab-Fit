import React from 'react'

const Newsletter = () => {
    const onSubmitHandler = (e)=>{
        e.preventDefault();
    }
  return (
    <div className='text-center'>
        <p className='text-2xl font-medium text-gray-800'>Help us improve</p>
        <p className='text-gray-400 mt-3'>
            Your Feedback is important to us. Please let us know how we can improve our service.
        </p>
        <form onSubmit={onSubmitHandler} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border pl-3'>
            <input type="text" placeholder='Enter your feedback' className='w-full sm:flex-1 outline-none'/>
            <button type='submit' className='bg-black text-white px-10 py-4 rounded-md'>Send</button>
        </form>
    </div>
  )
}

export default Newsletter
