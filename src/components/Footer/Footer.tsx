import { Logo } from '../Logo/Logo';
import "./Footer.scss";

export function Footer() {
    return (
        <footer className="footer">
            <div className="container footer__inner">
                <a className="logo" href="/" aria-label="Шесть городов - на главную">
                    <Logo />
                </a>
                <p>Учебный проект</p>
            </div>
        </footer>
    );
}