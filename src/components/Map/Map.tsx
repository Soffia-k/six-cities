import { MapPin } from "../MapPin/MapPin";

export function Map() {
    return (
        <section className="places-layout__map" aria-label="Map">
            <div className="map">
                <MapPin left="22%" top="30%" isActive={false}/>
                <MapPin left="45%" top="22%" isActive={false}/>
                <MapPin left="62%" top="40%" isActive={true}/>
                <MapPin left="38%" top="52%" isActive={false}/>
                <MapPin left="70%" top="53%" isActive={false}/>
                <MapPin left="28%" top="70%" isActive={false}/>
                <MapPin left="55%" top="78%" isActive={false}/>
                <MapPin left="80%" top="28%" isActive={false}/>
                <span className="map__note">Здесь - Яндекс Карты</span>
            </div>
        </section>
    );
}

