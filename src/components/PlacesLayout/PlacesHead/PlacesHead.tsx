import { SearchTools } from "./SearchTools/SearchTools"
import { Sort } from "./Sort/Sort";

export function PlacesHead() {
    return (
        <div className="places__head">
            <h2 className="places__title">312 places to stay in Amsterdam</h2>
            <div className="places__tools">
                <SearchTools />
                <Sort />
            </div>
        </div>
    );
}

