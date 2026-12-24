import { CitiesLink } from "./CitiesLink/CitiesLink";
import "./Navigation.scss";

export function Navigation() {
    return (
        <>
            <h1 className="visually-hidden">Cities</h1>
            <nav className="cities" aria-label="Cities">
                <div className="container">
                    <ul className="cities__list">
                        <CitiesLink isActive={false} href="#" name="Paris" />
                        <CitiesLink isActive={false} href="#" name="Cologne" />
                        <CitiesLink isActive={false} href="#" name="Brussels" />
                        <CitiesLink isActive={true} href="#" aria-current="page" name="Amsterdam" />
                        <CitiesLink isActive={false} href="#" name="Hamburg" />
                        <CitiesLink isActive={false} href="#" name="Dusseldorf" />
                    </ul>
                </div>
            </nav>
        </>
    );
}