
export default function ViewToggle({ view, onChange }) {
    return (
        <div className="d-flex gap-2 align-items-center">
            <div className="view-toggle p-1">
                <button className={view == "grid" ? "active" : ""} onClick={() => onChange("grid")} >
                    <i className="fa-solid fa-grip text-neutral-400"></i>
                </button>
                <button className={view == "list" ? "active" : ""} onClick={() => onChange("list")} >
                    <i className="fa-solid fa-bars text-neutral-400"></i>
                </button>
            </div>
        </div>
    );
}


