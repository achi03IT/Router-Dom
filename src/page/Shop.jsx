import React, { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'

const sampleProducts = [
  { id: 1, name: 'เสื้อยืดลายเท่', description: 'ผ้านุ่ม สวมสบาย', price: 290, image: 'https://picsum.photos/seed/p1/400/300' },
  { id: 2, name: 'รองเท้าผ้าใบ', description: 'เบาและทนทาน', price: 1200, image: 'https://picsum.photos/seed/p2/400/300' },
  { id: 3, name: 'โทรศัพท์มือถือ', description: 'สเปคดี ราคาคุ้ม', price: 5990, image: 'https://picsum.photos/seed/p3/400/300' },
  { id: 4, name: 'กระเป๋าเดินทาง', description: 'แข็งแรง มีหลายขนาด', price: 2250, image: 'https://picsum.photos/seed/p4/400/300' },
  { id: 5, name: 'หูฟังไร้สาย', description: 'เสียงใส แบตอึด', price: 890, image: 'https://picsum.photos/seed/p5/400/300' },
  { id: 6, name: 'แก้วน้ำสแตนเลส', description: 'เก็บความร้อนเย็นได้ดี', price: 250, image: 'https://picsum.photos/seed/p6/400/300' },
]

const Shop = () => {
  const [search, setSearch] = useState('')

  // Listen for search events dispatched by the global Header
  useEffect(() => {
    const handler = (e) => {
      const v = e && e.detail ? e.detail : ''
      setSearch(v)
    }
    window.addEventListener('shop-search', handler)
    return () => window.removeEventListener('shop-search', handler)
  }, [])

  const filtered = sampleProducts.filter(p =>
    p.name.toLowerCase().includes(search.trim().toLowerCase()) ||
    p.description.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <div>
      <main className="p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">ร้านค้าออนไลน์ (ตัวอย่าง)</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.length ? (
            filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>ไม่พบสินค้าที่ค้นหา: "{search}"</p>
          )}
        </div>
      </main>
    </div>
  )
}

export default Shop
