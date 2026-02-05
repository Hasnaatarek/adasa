export default function CategoryFilter({categories, selectedCategory, onChange}) {
    return (
        <div className="category-filter">
            {categories.map((cat) => (
                <button key={cat} className={`category-btn ${selectedCategory === cat ? "active" : "" }`} onClick={() => onChange(cat)}>
                    {cat}
                </button>
            ))}
        </div>
    );
}