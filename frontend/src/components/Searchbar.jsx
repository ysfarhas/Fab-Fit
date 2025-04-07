import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

const Searchbar = () => {
    const {search, setSearch, showSearch, setShowSearch} = useContext(ShopContext);
    const [visible,setVisible] = useState(false);
    const location = useLocation();

    useEffect(()=>{
        if(location.pathname.includes('collection')){
            setVisible(true);
        }else{
            setVisible(false);
        }
    },[location])

    const handleSubmit = (e) => {
        e.preventDefault();
        // Implement search functionality here
        console.log('Searching for:', search);
    }

    return showSearch && visible ? (
        <div className='border-t border-b bg-gray-50 text-center py-2 mt-16'>
            <div onSubmit={handleSubmit} className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-4 mx-3 rounded-full w-3/4 sm:w-1/2'>
                <input 
                    type="text" 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                    placeholder='Search' 
                    className='flex-1 outline-none bg-inherit text-sm' 
                    aria-label="Search products"
                />
                    
                
            </div>
            <button 
                onClick={() => setShowSearch(false)}
                className='inline-block ml-2 p-1 cursor-pointer'
                aria-label="Close search"
            >
                <img src={assets.cross_icon} alt="Close" className='w-3' />
            </button>
        </div>
    ) : null;
}

export default Searchbar;
