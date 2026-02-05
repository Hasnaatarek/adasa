export default function Pagination({ totalItems, itemsPerPage, currentPage, onPageChange}) {
    const totalPages = Math.ceil(totalItems / itemsPerPage);

    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    return (
        <div className="mt-5 text-center">
            <div className="d-flex justify-content-center gap-2">
                <button className="nav-btn" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
                    <i className="fa-solid fa-angle-right"></i>
                </button>

                {pages.map((page) => (
                    <button key={page} className={`page-btn ${page === currentPage ? "active" : ""}`} onClick={() => onPageChange(page)} >
                        {page}
                    </button>
                ))}

                <button className="nav-btn" disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>
                    <i className="fa-solid fa-angle-left"></i>
                </button>
            </div>
            <p className="text-neutral-500 font-14 mt-3 mb-0">
                صفحة {currentPage} من {totalPages}
            </p>
        </div>
    );
}

