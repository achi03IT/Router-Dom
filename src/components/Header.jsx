import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Header = ({ search, setSearch }) => {
  // If parent provides search props (legacy), use them; otherwise use local state
  const [localSearch, setLocalSearch] = useState('')

  const value = typeof search !== 'undefined' ? search : localSearch
  const onChange = (e) => {
    const v = e.target.value
    if (typeof setSearch === 'function') setSearch(v)
    setLocalSearch(v)
    // Broadcast for pages that listen
    try {
      window.dispatchEvent(new CustomEvent('shop-search', { detail: v }))
    } catch (err) {
      // ignore
    }
  }

  return (
    <header className="sticky top-0 z-40 shadow-sm" style={{background: 'linear-gradient(90deg, #4f46e5, #7c3aed)'}}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-white text-2xl font-bold">อชิ.Shop</Link>
          <nav className="hidden md:flex items-center gap-4">
            <Link to="/shop" className="text-indigo-100 hover:text-white">ร้านค้า</Link>
            <Link to="/about" className="text-indigo-100 hover:text-white">เกี่ยวกับ</Link>
            <Link to="/contact" className="text-indigo-100 hover:text-white">ติดต่อ</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center">
            <input
              type="search"
              value={value}
              onChange={onChange}
              placeholder="ค้นหา สินค้า..."
              className="form-control block w-64 px-3 py-1.5 text-sm text-gray-700 bg-white border border-solid border-gray-300 rounded"
            />
            <button className="btn btn-light ms-2">ค้นหา</button>
          </div>

          <Link to="/shop" className="text-white relative">
            <i className="bi bi-cart3 fs-4"></i>
            <span className="position-absolute translate-middle badge rounded-pill bg-danger" style={{right: '-8px', top: '-8px'}}>3</span>
          </Link>
        </div>
      </div>
    </header>
  )
}

export default Header
