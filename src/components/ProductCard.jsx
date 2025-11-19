import React from 'react'

const ProductCard = ({ product }) => {
  const isFeatured = product.isFeatured || false

  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white card-hover relative overflow-hidden">
      {isFeatured && (
        <span className="position-absolute badge bg-danger" style={{left: '10px', top: '10px'}}>แนะนำ</span>
      )}

      <div className="overflow-hidden rounded">
        <img src={product.image} alt={product.name} className="w-full h-44 object-cover rounded mb-3" />
      </div>

      <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
      <p className="text-gray-600 mb-3 text-sm">{product.description}</p>

      <div className="flex items-center justify-between">
        <span className="price-tag">฿{product.price}</span>
        <button className="btn btn-gradient">เพิ่มลงตะกร้า</button>
      </div>
    </div>
  )
}

export default ProductCard
