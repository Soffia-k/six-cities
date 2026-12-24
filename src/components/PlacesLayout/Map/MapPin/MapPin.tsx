type MapPinType = {
    left: string;
    top: string;
    isActive: boolean;
};

export function MapPin({ left, top, isActive }: MapPinType) {
    return (
        <span className={isActive ? 'map__pin map__pin--active' : 'map__pin'} style={{ left: left, top: top, }}><svg aria-hidden="true"><use href="#icon-pin"></use></svg></span>
    );
}