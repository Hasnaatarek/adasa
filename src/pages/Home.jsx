import React from 'react';
import { Link } from 'react-router-dom';
import blogsData from "../data/posts.json";

export default function Home() {
    const posts = blogsData.posts;
    const featuredPosts = posts.filter(post => post.featured).slice(0, 3);
    const latestPosts = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 3);
    const categories = [...new Set(posts.map(post => post.category))];
    const categoryCount = category => posts.filter(post => post.category === category).length;
    const categoryIcons = {
        "إضاءة": <i className="fa-solid fa-sun text-orange-500"></i>,
        "بورتريه": <i className='fa-solid fa-user text-orange-500'></i>,
        "مناظر طبيعية": <i className="fa-solid fa-mountain-sun text-orange-500"></i>,
        "تقنيات": <i className="fa-solid fa-sliders text-orange-500"></i>,
        "معدات": <i className="fa-solid fa-sun text-orange-500"></i>
    };

    return (
        <>
        <section className='home-hero-section position-relative'>
            <div className="container d-flex align-items-center flex-column overflow-hidden">
                <div className="position-absolute"></div>
                <div className="position-relative text-center">
                    <div className="py-2 px-3 section-label text-white rounded-pill">
                        <span>مرحباً بك في </span><span>عدسة</span>
                    </div>
                    <h1 className='text-white mb-4'>اكتشف <span className='gradient-text'>فن</span><br />التصوير الفوتوغرافي</h1>
                    <p className='text-neutral-400 fs-4 mb-5'>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
                    <div className="d-flex gap-3 justify-content-center mb-5">
                        <Link className='text-decoration-none explore-articles d-flex gap-2 align-items-center rounded-pill' to="/blog"><span>استكشف المقالات</span><i class="fa-solid fa-arrow-left"></i></Link>
                        <Link className='text-decoration-none know-more rounded-pill d-flex align-items-center gap-2' to="/about"><i className="fa-solid fa-circle-exclamation"></i><span>اعرف المزيد</span></Link>
                    </div>
                    <div className="row">
                        <div className="col-3">
                            <div className="glass-card">
                                <i className="fa-solid fa-newspaper fs-4 mb-1"></i>
                                <p className='m-0 fw-bold gradient-text'>+50</p>
                                <p className='m-0 text-neutral-500'>مقالة</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="glass-card">
                                <i className="fa-solid fa-users fs-4 mb-1"></i>
                                <p className='m-0 fw-bold gradient-text'>+10ألف</p>
                                <p className='m-0 text-neutral-500'>قارئ</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="glass-card">
                                <i className="fa-solid fa-folder-open fs-4 mb-1"></i>
                                <p className='m-0 fw-bold gradient-text'>4</p>
                                <p className='m-0 text-neutral-500'>تصنيفات</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="glass-card">
                                <i className="fa-solid fa-pen-nib fs-4 mb-1"></i>
                                <p className='m-0 fw-bold gradient-text'>6</p>
                                <p className='m-0 text-neutral-500'>كاتب</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section className='home-distinctive-section'>
            <div className="container">
                <div className="d-flex justify-content-between align-items-end mb-5">
                    <div>
                        <div className="py-2 px-3 distinctive text-white rounded-pill mb-3">
                            <span>مميز</span>
                        </div>
                        <h2 className='text-white'>مقالات مختارة</h2>
                        <p className='mt-3 mb-0 text-neutral-400 fs-5'>محتوى منتقى لبدء رحلة تعلمك</p>
                    </div>
                    <Link className='text-decoration-none text-white view-all fw-medium d-flex gap-2 justify-content-center align-items-center' to="/blog">عرض الكل<i class="fa-solid fa-angle-left"></i></Link>
                </div>
                <div>
                    {featuredPosts.map(post => (
                        <article key={post.id} className='overflow-hidden'>
                            <Link className='text-decoration-none' to={`/blog/${post.slug}`}>
                                <div className="row">
                                    <div className="col-lg-6 p-0">
                                        <div className="position-relative ">
                                            <div className="position-absolute distinctive-span rounded-pill">
                                                <span className='text-white fw-semibold d-flex gap-1 justify-content-center align-items-center'><i class="fa-solid fa-star"></i>مميز</span>
                                            </div>
                                            <img className='h-100 w-100 object-fit-cover' src={post.image} alt={post.title} />
                                        </div>
                                    </div>
                                    <div className="col-lg-6 p-0">
                                        <div className="adasa-card">
                                            <div className="d-flex gap-3 mb-3">
                                                <span className='badge fw-semibold rounded-pill'>{post.category}</span>
                                                <span className='d-flex gap-1 justify-content-center align-items-center text-neutral-500'><i className="fa-regular fa-clock" /> {post.readTime}</span>
                                            </div>
                                            <h3 className='text-white mb-3 fw-bold'>{post.title}</h3>
                                            <p className='mb-4 text-neutral-400'>{post.excerpt}</p>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="position-relative">
                                                        <img src={post.author.avatar} className="rounded-circle author-img" />
                                                        <div className="position-absolute orange-circle rounded-circle p-0"></div>
                                                    </div>
                                                    <div>
                                                        <span className="d-block text-white">{post.author.name}</span>
                                                        <span className="text-neutral-500 font-12">{post.date}</span>
                                                    </div>
                                                </div>
                                                <Link to="" className="read-link d-flex justify-content-center align-items-center gap-2 text-decoration-none text-orange-500 fw-semibold">
                                                    اقرأ المقال <i className="fa-solid fa-arrow-left" />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </article>
                    ))}
                </div>
            </div>
        </section>
        <section className='home-classification-section'>
            <div className="container position-relative d-flex align-items-center flex-column overflow-hidden">
                <div className="py-2 px-3 section-label text-white rounded-pill mb-3">
                    <span>التصنيفات</span>
                </div>
                <div className="mb-5 text-center">
                    <h2 className='text-white'>استكشف حسب الموضوع</h2>
                    <p className='mt-3 mb-0 text-neutral-400'>اعثر على محتوى مصمم حسب اهتماماتك</p>
                </div>
                <div className="row w-100 gy-4">
                    {categories.map(category =>(
                        <div key={category} className="col-3">
                            <div className='inner-col-3'>
                                <Link className='text-decoration-none' to={`/blog?category=${category}`}>
                                    <div className="p-4 clasi-card position-relative z-1">
                                        <div className="mb-3 icon-clasi-card d-flex align-items-center justify-content-center">
                                            {categoryIcons[category]}
                                        </div>
                                        <h3 className='mb-1 text-white fw-bold'>{category}</h3>
                                        <p className='m-0 text-neutral-500 font-14'>{categoryCount(category)} مقالة</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        <section className='home-latest-section'>
            <div className="container">
                <div className="d-flex justify-content-between align-items-end mb-5">
                    <div>
                        <div className="py-2 px-3 latest text-white rounded-pill mb-3">
                            <span>الأحدث</span>
                        </div>
                        <h2 className='text-white'>أحدث المقالات</h2>
                        <p className='mt-3 mb-0 text-neutral-400 fs-5'>محتوى جديد طازج من المطبعة</p>
                    </div>
                    <Link className='text-decoration-none text-white View-all-articles fw-semibold d-flex gap-2 justify-content-center align-items-center' to="/blog">عرض جميع المقالات<i class="fa-solid fa-arrow-left"></i></Link>
                </div>
                <div className="row">
                    {latestPosts.map(post =>(
                        <div key={post.id} className="col-4">
                            <article className='overflow-hidden'>
                                <Link className='text-decoration-none' to={`/blog/${post.slug}`}>
                                    <div className="position-relative overflow-hidden">
                                        <img className='w-100 h-100 object-fit-cover' src={post.image} alt={post.title} />
                                        <div className="position-absolute latest-article-span rounded-pill">
                                            <span className='fw-semibold text-white'>{post.category}</span>
                                        </div>
                                        <div className=""></div>
                                    </div>
                                    <div className="p-4">
                                        <div className="text-neutral-500 d-flex gap-2 mb-2 font-14 d-flex align-items-center">
                                            <span className='d-flex gap-1 justify-content-center align-items-center'><i className="fa-regular fa-clock" />{post.readTime}</span>
                                            <span className='circle-gray rounded-circle'></span>
                                            <span>{post.date}</span>
                                        </div>
                                        <h3 className='text-white fw-bold font-20'>{post.title}</h3>
                                        <p className='text-neutral-400 font-14'>{post.excerpt}</p>
                                        <div className="auther-article pt-3 d-flex justify-content-between align-items-center">
                                            <div className="d-flex gap-2 align-items-center">
                                                <img className='auther-article-img' src={post.author.avatar} alt="" />
                                                <div className="">
                                                    <p className='text-white fw-medium font-14 m-0'>{post.author.name}</p>
                                                    <p className='text-neutral-500 font-12 m-0'>{post.author.role}</p>
                                                </div>
                                            </div>
                                            <div className="rounded-circle d-flex justify-content-center align-items-center text-orange-500">
                                                <i className="fa-solid fa-angle-left"></i>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </article>
                        </div>
                    ))}
                </div>
            </div>
        </section>
        <section className='home-Subscribe-section'>
            <div className="container">
                <div className="Subscribe-card text-center">
                    <div className="mail-card mb-4 d-flex justify-content-center align-items-center text-white">
                        <i className="fa-regular fa-envelope"></i>
                    </div>
                    <h2 className='text-white mb-3 fw-bold'>اشترك في <span className='gradient-text'>نشرتنا الإخبارية</span></h2>
                    <p className='text-neutral-400 mb-4'>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
                    <div className="d-flex gap-2 justify-content-center mb-4">
                        <input type="email" class="form-control" placeholder="أدخل بريدك الإلكتروني" aria-label="email"/>
                        <button className='Subscribe-now fw-semibold text-white border-0'>اشترك الآن</button>
                    </div>
                    <div className="d-flex gap-4 justify-content-center text-neutral-500">
                        <div className="d-flex gap-2">
                            <div className="">
                                <img className='auther-article-img' src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face" alt="" />
                                <img className='auther-article-img' src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face" alt="" />
                                <img className=' auther-article-img' src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face" alt="" />
                            </div>
                            <span className='text-gray'>انضم لـ <span className='text-white'>+10,000</span> مصور</span>
                        </div>
                        <span>.</span>
                        <span>بدون إزعاج</span>
                        <span>.</span>
                        <span>إلغاء الاشتراك في أي وقت</span>
                    </div>
                </div>
            </div>
        </section>
        </>
    )
}