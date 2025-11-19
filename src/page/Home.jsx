import React from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'

const featured = [
  { id: 1, name: 'เสื้อยืดลายเท่', description: 'ผ้านุ่ม สวมสบาย', price: 290, image: 'https://picsum.photos/seed/p1/600/400' },
  { id: 2, name: 'รองเท้าผ้าใบ', description: 'เบาและทนทาน', price: 1200, image: 'https://picsum.photos/seed/p2/600/400' },
  { id: 3, name: 'หูฟังไร้สาย', description: 'เสียงใส แบตอึด', price: 890, image: 'https://picsum.photos/seed/p5/600/400' },
]

const Home = () => {
  return (
    <div>
      {/* Hero */}
      <header style={{background: 'linear-gradient(90deg, #7c3aed, #4f46e5)'}} className="text-white">
        <div className="container mx-auto px-6 py-14 lg:py-20 flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl lg:text-6xl font-extrabold mb-4 leading-tight">ร้านค้าออนไลน์ของอชิ<br className="hidden lg:block" /> สินค้าดี ราคาคุ้ม</h1>
            <p className="mb-6 text-lg text-indigo-100/90">คัดสรรสินค้าที่ตอบโจทย์ทุกไลฟ์สไตล์ ทั้งแฟชั่น อุปกรณ์อิเล็กทรอนิกส์ และของใช้ประจำวัน</p>
            <div className="flex items-center gap-3">
              <Link to="/shop" className="btn btn-gradient px-4 py-2 rounded-lg">ช้อปเลย</Link>
              <a href="#featured" className="text-indigo-100 underline">ดูสินค้าแนะนำ</a>
            </div>
            <div className="mt-6 flex gap-4">
              <div className="bg-white/10 px-3 py-2 rounded-lg text-sm">ส่งฟรีเมื่อซื้อครบ 1,000 บาท</div>
              <div className="bg-white/10 px-3 py-2 rounded-lg text-sm">รับประกันสินค้า 7 วัน</div>
            </div>
          </div>
          <div className="flex-1">
            <div className="shadow-2xl rounded overflow-hidden">
              <img src="https://picsum.photos/seed/hero/1000/600" alt="hero" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
        <svg className="hero-wave" viewBox="0 0 1440 120" preserveAspectRatio="none"><path fill="#ffffff" d="M0,24L48,32C96,40,192,56,288,64C384,72,480,72,576,53.3C672,35,768,0,864,0C960,0,1056,35,1152,48C1248,61,1344,51,1392,45.3L1440,40L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path></svg>
      </header>

      {/* Featured products */}
      <main className="p-8 container mx-auto" id="featured">
        <h2 className="text-2xl font-bold mb-4">สินค้าแนะนำ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <section className="mt-8 p-6 bg-white rounded shadow-sm">
          <h3 className="text-xl font-semibold mb-2">ข่าวสาร & โปรโมชั่น</h3>
          <ul className="list-disc ml-6">
            <li>ส่งฟรีเมื่อซื้อครบ 1,000 บาท</li>
            <li>รับส่วนลด 10% สำหรับลูกค้าใหม่ (โค้ด: WELCOME10)</li>
            <li>สินค้ามีจำนวนจำกัด รีบสั่งก่อนสินค้าหมด</li>
          </ul>
        </section>
      </main>
    </div>
  )
}

export default Home