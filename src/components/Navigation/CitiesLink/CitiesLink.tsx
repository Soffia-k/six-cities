import "./CitiesLink.scss";

type CitiesLinkType = {
    name: string;
    href: string;
    isActive: boolean;
    [key: string]: unknown;
};

export function CitiesLink({ name, href, isActive, ...rest }: CitiesLinkType) {
    return (
        <li>
            <a className={isActive ? 'cities__link cities__link--active' : 'cities__link'} href={href} {...rest}>
                {name}
            </a>
        </li>
    );
}