import React from 'react'
import { useEffect } from 'react';
import Detailpage from '../components/content/Product/Detailpage';

const Product = () => {
  useEffect(() => {
    document.title = "GBS | Product";
  }, []);

  return (
    <div className='lg:mt-17.6 sm:mt-17 mt-21'>
      {/* Detailpage now handles the layout for the image, text, and the Info tabs */}
      <Detailpage />
    </div>
  )
}

export default Product