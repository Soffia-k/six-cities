export function SearchTools() {
    return (
        <label className="search">
            <span className="visually-hidden">Search by title</span>
            <svg className="search__icon" aria-hidden="true"><use href="#icon-search"></use></svg>
            <input className="field search__input" type="search" placeholder="Search by title" value="" />
        </label>
    );
}

