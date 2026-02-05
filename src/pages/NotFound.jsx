import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <>
        <section className='notfount-page position-relative text-center'>
            <div className="position-absolute"></div>
            <div className="container position-relative px-3">
                <div className="mb-4">
                    <h1>404</h1>
                </div>
                <div className="position-relative face-sad rounded-circle d-flex justify-content-center align-items-center">
                    <div className="d-flex justify-content-center align-items-center">
                        <i className="fa-regular fa-face-frown text-orange-500 fs-1 d-flex justify-content-center align-items-center"></i>
                    </div>
                    <div className="position-absolute square-orange"></div>
                    <div className="position-absolute circle-yellow rounded-circle"></div>
                </div>
                <h2 className='fw-bold text-white mb-3'>عفواً! الصفحة غير موجودة</h2>
                <p className='text-neutral-400 font-18 mb-5'>الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.</p>
                <div className="d-flex justify-content-center gap-3 mb-5">
                    <Link className='go-home text-decoration-none rounded-pill d-flex gap-2 justify-content-center align-items-center' to="/"><i class="fa-regular fa-house"></i> الذهاب للرئيسية</Link>
                    <Link className='browse-articles text-decoration-none rounded-pill d-flex gap-2 justify-content-center align-items-center' to="/blog"><i class="fa-regular fa-newspaper"></i> تصفح المقالات</Link>
                </div>
                <div className="notfound-footer">
                    <p className='text-neutral-500 font-14'>قد تجد هذه مفيدة:</p>
                    <div className="d-flex gap-3 justify-content-center font-14">
                        <Link className='text-decoration-none text-orange-500' to="/blog">المدونة</Link>
                        <span className='text-neutral-600'>•</span>
                        <Link className='text-decoration-none text-orange-500' to="/about">من نحن</Link>
                        <span className='text-neutral-600'>•</span>
                        <Link className='text-decoration-none text-orange-500' to="/privacy">الخصوصية</Link>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}