import React from 'react';
import ProductCard from './ProductCard';
import { placeholderProducts } from '../data';

function ProductList() {
  return (
    <>

      <h2 className="text-center mb-4 mt-3">DESTAQUES</h2>

      <div className="row">
        {placeholderProducts.map(product => (
          <ProductCard 
            key={product.id}
            id={product.id} 
            title={product.title}
            artist={product.artist}
            price={product.price}
            imageUrl={product.imageUrl}
            date={product.date}
          />
        ))}
      </div>

    </>
  );
}

export default ProductList;