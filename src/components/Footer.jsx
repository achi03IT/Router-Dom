import React from 'react'

const Footer = () => {
  return (
    <footer className="mt-12 text-white" style={{background: 'linear-gradient(180deg, #4f46e5, #7c3aed)'}}>
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="hero-wave" style={{transform: 'translateY(-1px)'}}>
        <path fill="#ffffff" d="M0,32L48,37.3C96,43,192,53,288,69.3C384,85,480,107,576,112C672,117,768,107,864,90.7C960,75,1056,53,1152,53.3C1248,53,1344,75,1392,85.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
      </svg>

      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-bold text-2xl mb-3">อชิ.Shop</h4>
          <p className="text-sm text-indigo-50/90">ร้านค้าออนไลน์ของอชิ — เลือกซื้อสินค้าที่คุณชอบได้ทุกที่ ทุกเวลา</p>
          <div className="mt-4 flex items-center gap-3">
            <a href="https://instagram.com/a._lve24" target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-white/20 p-2 rounded-full"><i className="bi bi-instagram text-white fs-4"></i></a>
            <a href="https://facebook.com/ChiiCiji.KUbb" target="_blank" rel="noreferrer" className="bg-white/10 hover:bg-white/20 p-2 rounded-full"><i className="bi bi-facebook text-white fs-4"></i></a>
            <a href="mailto:achi0642052338@gmail.com" className="bg-white/10 hover:bg-white/20 p-2 rounded-full"><i className="bi bi-envelope text-white fs-4"></i></a>
          </div>
        </div>

        <div>
          <h5 className="font-semibold mb-3">เมนู</h5>
          <ul className="space-y-2 text-indigo-50/90">
            <li><a href="/shop" className="hover:underline">ร้านค้า</a></li>
            <li><a href="/about" className="hover:underline">เกี่ยวกับ</a></li>
            <li><a href="/contact" className="hover:underline">ติดต่อ</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-semibold mb-3">ติดต่อเรา</h5>
          <p className="text-indigo-50/90">อีเมล: <a href="mailto:achi0642052338@gmail.com" className="underline">achi0642052338@gmail.com</a></p>
          <p className="text-indigo-50/90 mt-2">โทร: <a href="tel:0902479634" className="underline">090-247-9634</a></p>
          <div className="mt-4">
            <label className="form-label text-sm text-indigo-50/90">รับข่าวสาร</label>
            <div className="d-flex mt-2">
              <input type="email" placeholder="อีเมลของคุณ" className="form-control" />
              <button className="btn btn-light ms-2">สมัคร</button>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center py-4 text-indigo-100/80 text-sm">© {new Date().getFullYear()} อชิ.Shop — สงวนลิขสิทธิ์</div>
    </footer>
  )
}

export default Footer
