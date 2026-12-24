import logo from '@img/logo.svg'
import "./Logo.scss";

export function Logo() {
    return (
        <>
            <img className="logo__mark" src={logo} width="32" height="32" alt="" />
            <span className="logo__text">six<span>cities</span></span>
        </>

    );
}