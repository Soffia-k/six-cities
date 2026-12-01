export function PlacesHead() {
    return (
        <div className="places__head">
            <h2 className="places__title">312 places to stay in Amsterdam</h2>
            <div className="places__tools">
                <label className="search">
                    <span className="visually-hidden">Search by title</span>
                    <svg className="search__icon" aria-hidden="true"><use href="#icon-search"></use></svg>
                    <input className="field search__input" type="search" placeholder="Search by title" value="" />
                </label>
                <div className="sort sort--opened">
                    <span className="sort__caption" id="sort-caption">Sort by</span>
                    <button className="sort__current" type="button" aria-haspopup="listbox" aria-expanded="true" aria-labelledby="sort-caption sort-current">
                        <span id="sort-current">Popular</span>
                        <svg className="sort__arrow" aria-hidden="true"><use href="#icon-arrow"></use></svg>
                    </button>
                    <ul className="sort__list" role="listbox" aria-labelledby="sort-caption">
                        <li className="sort__option sort__option--active" role="option" aria-selected="true">Popular</li>
                        <li className="sort__option sort__option--focused" role="option" aria-selected="false">Price: low to high</li>
                        <li className="sort__option" role="option" aria-selected="false">Price: high to low</li>
                        <li className="sort__option" role="option" aria-selected="false">Top rated first</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

