import React from 'react'

const Contact = () => {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">ติดต่อ</h1>

      <ul className="list-unstyled">
        <li className="d-flex align-items-center mb-2">
          <i className="bi bi-instagram fs-4 me-2" aria-hidden="true"></i>
          <a href="https://instagram.com/a._lve24" target="_blank" rel="noreferrer" className="text-decoration-none">IG: a._lve24</a>
        </li>

        <li className="d-flex align-items-center mb-2">
          <i className="bi bi-facebook fs-4 me-2" aria-hidden="true"></i>
          <a href="https://facebook.com/ChiiCiji.KUbb" target="_blank" rel="noreferrer" className="text-decoration-none">FB: ChiiCiji KUbb</a>
        </li>

        <li className="d-flex align-items-center mb-2">
          <i className="bi bi-person-badge fs-4 me-2" aria-hidden="true"></i>
          <span>KUbb: ChiiCiji</span>
        </li>

        <li className="d-flex align-items-center mb-2">
          <i className="bi bi-telephone fs-4 me-2" aria-hidden="true"></i>
          <a href="tel:0902479634" className="text-decoration-none">090-247-9634</a>
        </li>

        <li className="d-flex align-items-center mb-2">
          <i className="bi bi-envelope fs-4 me-2" aria-hidden="true"></i>
          <a href="mailto:achi0642052338@gmail.com" className="text-decoration-none">achi0642052338@gmail.com</a>
        </li>
      </ul>

    </div>
  )
}

export default Contact