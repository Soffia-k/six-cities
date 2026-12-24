import { ViewSwitch } from "./ViewSwitch/ViewSwitch";
import { Map } from "./Map/Map";
import { PlacesHead } from "./PlacesHead/PlacesHead";
import { PlacesGrid } from "./PlacesGrid/PlacesGrid";
import "./PlacesLayout.scss";

export function PlacesLayout() {

    return (
        <div className="container places-layout">
            <ViewSwitch />
            <Map />

            <section className="places places-layout__list">
                <PlacesHead />
                <PlacesGrid />
            </section >
        </div >
    );
}