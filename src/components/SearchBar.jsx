
export default function SearchBar({ value, onChange }) {
    return (
        <div className="search-bar position-relative">
            <input type="text" placeholder="ابحث في المقالات..." value={value} onChange={(e) => onChange(e.target.value)} />
            <i className="fa-solid fa-magnifying-glass position-absolute text-neutral-500"></i>
        </div>
    );
}
