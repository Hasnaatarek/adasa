import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <>
        <nav className="navbar navbar-expand-lg position-fixed top-0 right-0 left-0 w-100 z-2 p-0">
            <div className="container p-0">
                <Link to="/" className='d-flex gap-2 text-decoration-none'>
                    <div>
                        <img src="../../public/logo-GdqARQRt.png" className='logo-img position-static' alt="" />
                    </div>
                    <div className='d-flex flex-column'>
                        <span className='text-white font-size-20 fw-bold'>عدسة</span>
                        <span className='color-orange-400 font-size-12'>عالم التصوير الفوتوغرافي</span>
                    </div>
                </Link>
                <div className="collapse navbar-collapse justify-content-center" id="navbarSupportedContent">
                    <div className="text-white">
                        <ul className="navbar-nav mb-2 mb-lg-0 p-1 border rounded-pill">
                            <li className="nav-item">
                                <NavLink className="nav-link rounded-pill" aria-current="page" to="/">الرئيسية</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link rounded-pill" to="/blog">المدونة</NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink className="nav-link rounded-pill" to="/about">من نحن</NavLink>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className='d-flex gap-2'>
                    <button className='search-button'>
                        <i className="fa-solid fa-magnifying-glass"></i>
                    </button>
                    <Link className='start-button text-white rounded-pill text-decoration-none d-flex align-items-center' to="/blog">ابدأ القراءة</Link>
                </div>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon" />
                </button>
            </div>
        </nav>
        </>
    )
}