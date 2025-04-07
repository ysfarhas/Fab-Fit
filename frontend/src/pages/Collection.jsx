import React, { useContext, useEffect, useState, useMemo } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'

const Collection = () => {
  const { products, search } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [sortBy, setSortBy] = useState('relevant');
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [genderFilter, setGenderFilter] = useState([]);

  useEffect(() => {
    if (products && products.length > 0) {
      let filtered = [...products];

      if (search && search.trim() !== '') {
        filtered = filtered.filter(product =>
          product.name.toLowerCase().includes(search.toLowerCase()) ||
          (product.description && product.description.toLowerCase().includes(search.toLowerCase()))
        );
      }

      setFilteredProducts(filtered);
    }
  }, [products, search]);

  const toggleGender = (e) => {
    const value = e.target.value;
    setGenderFilter(prev =>
      prev.includes(value)
        ? prev.filter(item => item !== value)
        : [...prev, value]
    );
  }

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...filteredProducts];

    // Gender filtering (case-insensitive)
    if (genderFilter.length > 0) {
      result = result.filter(product => {
        const name = product.name.toLowerCase();
        return genderFilter.some(gender => name.includes(gender.toLowerCase()));
      });
    }

    // Sorting
    switch (sortBy) {
      case 'low-high':
        return [...result].sort((a, b) => a.price - b.price);
      case 'high-low':
        return [...result].sort((a, b) => b.price - a.price);
      default:
        return result;
    }
  }, [filteredProducts, genderFilter, sortBy]);

  if (!products || products.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-20 border-t max-w-7xl mx-auto'>
      {/* Filter Sidebar */}
      <div className='sm:w-[200px]'>
        <h3 className='text-lg font-semibold mb-4'>Filter by Category</h3>
        <div className='space-y-2'>
          <label className='flex items-center gap-2'>
            <input
              type="checkbox"
              value="men"
              checked={genderFilter.includes('men')}
              onChange={toggleGender}
            />
            Men
          </label>
          <label className='flex items-center gap-2'>
            <input
              type="checkbox"
              value="women"
              checked={genderFilter.includes('women')}
              onChange={toggleGender}
            />
            Women
          </label>
          <label className='flex items-center gap-2'>
            <input
              type="checkbox"
              value="kids"
              checked={genderFilter.includes('kids')}
              onChange={toggleGender}
            />
            Kids
          </label>
        </div>
      </div>

      {/* Products Display */}
      <div className='flex-1'>
        <div className='flex justify-between items-center mb-8'>
          <Title text1={'ALL'} text2={'COLLECTIONS'} />

          <select
            className='bg-white/80 backdrop-blur-md shadow-sm rounded-lg text-sm px-4 py-2 border-none outline-none'
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="relevant">Sort by: Relevant</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {filteredAndSortedProducts.map((item, index) => (
            <ProductItem
              key={item._id || index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Collection;
