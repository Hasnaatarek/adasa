import { useState } from "react";
import blogsData from "../data/posts.json";
import BlogCard from "../components/BlogCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ViewToggle from "../components/ViewToggle";
import Pagination from "../components/Pagination";

const POSTS_PER_PAGE = 6;

export default function Blogs() {
    const posts = blogsData.posts;
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("جميع المقالات");
    const [view, setView] = useState("grid");
    const [currentPage, setCurrentPage] = useState(1);
    // category
    const categories = ["جميع المقالات", ...new Set(posts.map((post) => post.category))];
    // filter
    const filteredPosts = posts.filter((post) => {
        const matchSearch = post.title.includes(searchTerm) || post.excerpt.includes(searchTerm);
        const matchCategory = selectedCategory === "جميع المقالات" || post.category === selectedCategory;

        return matchSearch && matchCategory;
    });
    // Pagination
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

    return (
        <section className="blogs-page">
            <div className='blog-hero-section position-relative'>
                <div className="container d-flex align-items-center flex-column overflow-hidden">
                    <div className="position-absolute"></div>
                    <div className="position-relative text-center">
                        <div className="py-2 px-3 mb-4 section-label text-white rounded-pill">
                            <span className=""><i className="fa-regular fa-newspaper"></i> مدونتنا</span>
                        </div>
                        <h1 className='text-white mb-4 fw-bold'>استكشف  <span className='gradient-text'>مقالاتنا</span><br /></h1>
                        <p className='text-neutral-400 font-20 m-0'>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث</p>
                    </div>
                </div>
            </div>
            <div className="blogs-controls position-sticky z-3">
                <div className="container">
                    <div className="d-flex justify-content-between">
                        <SearchBar value={searchTerm} onChange={setSearchTerm} />
                        <CategoryFilter categories={categories} selectedCategory={selectedCategory} onChange={setSelectedCategory} />
                    </div>
                </div>
            </div>
            <div className="container blogs-card">
                <div className="toggle">
                    <div className="d-flex justify-content-between align-items-center">
                        <p className="text-neutral-400">عرض <span className="fw-bold text-white">{filteredPosts.length}</span> مقالات</p>
                        <ViewToggle view={view} onChange={setView} />
                    </div>
                </div>
                <div className={`blogs-list ${view}`}>
                    <div className="row g-4">
                        {paginatedPosts.map((post) => (
                        <BlogCard key={post.id} post={post} view={view} />
                        ))}
                    </div>
                </div>
                <Pagination totalItems={filteredPosts.length} itemsPerPage={POSTS_PER_PAGE} currentPage={currentPage} onPageChange={setCurrentPage} />
            </div>
        </section>
    );
}

