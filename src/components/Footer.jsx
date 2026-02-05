import React from 'react'
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <>
        <footer className='text-neutral-300 rights-footer'>
            <div className="container">
                <div className="row">
                    <div className="col-lg-3">
                        <div >
                            <Link className='d-flex gap-2 text-decoration-none align-items-center mb-4' to="/">
                                <div className="footer-logo d-flex justify-content-center align-items-center">
                                    <span className='font-20 text-white fw-bold'>ع</span>
                                </div>
                                <span className='font-20 text-white fw-bold'>عدسة</span>
                            </Link>
                            <p className='text-neutral-500 font-14 mb-4'>مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.</p>
                            <div className="d-flex gap-2">
                                <Link className='social text-neutral-500 text-decoration-none d-flex justify-content-center align-items-center' to="https://twitter.com/adasah" target="_blank" >
                                    <i className="fa-brands fa-x-twitter"></i>
                                </Link>
                                <Link className='social text-neutral-500 text-decoration-none d-flex justify-content-center align-items-center' to="https://github.com/adasah" target='_blank'>
                                    <i className="fa-brands fa-github"></i>
                                </Link>
                                <Link className='social text-neutral-500 text-decoration-none d-flex justify-content-center align-items-center' to="https://linkedin.com/company/adasah" target="_blank">
                                    <i className="fa-brands fa-linkedin"></i>
                                </Link>
                                <Link className='social text-neutral-500 text-decoration-none d-flex justify-content-center align-items-center' to="https://youtube.com/@adasah" target="_blank">
                                    <i className="fa-brands fa-youtube"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div>
                            <h4 className='fw-semibold d-flex gap-2 align-items-center mb-4 font-18'><span className='line-orange rounded-pill'></span>استكشف</h4>
                            <ul className='text-neutral-500 font-14 p-0'>
                                <li className='mb-3 d-flex pe-2'>الرئيسية</li>
                                <li className='mb-3 d-flex pe-2'>المدونة</li>
                                <li className='mb-3 d-flex pe-2'>من نحن</li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div>
                            <h4 className='fw-semibold d-flex gap-2 align-items-center mb-4 font-18'><span className='line-orange rounded-pill'></span>التصنيفات</h4>
                            <ul className='text-neutral-500 font-14 p-0'>
                                <li className='mb-3 d-flex pe-2'>إضاءة</li>
                                <li className='mb-3 d-flex pe-2'>بورتريه</li>
                                <li className='mb-3 d-flex pe-2'>مناظر طبيعية</li>
                                <li className='mb-3 d-flex pe-2'>تقنيات</li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-3">
                        <div>
                            <h4 className='fw-semibold d-flex gap-2 align-items-center mb-4 font-18'><span className='line-orange rounded-pill'></span>ابقى على اطلاع</h4>
                            <p className='text-neutral-500 font-14'>اشترك للحصول على أحدث المقالات والتحديثات.</p>
                            <div>
                                <input type="email" class="form-control font-14 w-100" placeholder="أدخل بريدك الإلكتروني" aria-label="email"/>
                                <button className='footer-subscribe-now rounded-pill fw-semibold text-white border-0 w-100'>اشترك</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="rights-footer d-flex justify-content-between align-items-center py-4">
                    <p>© 2026 عدسة . صنع بكل <i className='fa-solid fa-heart text-orange-500'></i> جميع الحقوق محفوظة.</p>
                    <div className="d-flex gap-3">
                        <p>سياسة الخصوصية</p>
                        <p>شروط الخدمة</p>
                    </div>
                </div>
            </div>
        </footer>
        </>
    )
}