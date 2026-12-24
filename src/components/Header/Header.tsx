import user from '@avatars/user-3.svg'
import { NavLink } from "react-router";
import "./Header.scss";
import { Logo } from '../Logo/Logo';

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <NavLink to="/" className="logo">
          {/* <div aria-label="Шесть городов - на главную"> */}
            <Logo />
          {/* </div> */}
        </NavLink>

        <NavLink to="/favourites" className="user-nav">
          {/* <div aria-label="Пользователь"> */}
            <img className="user-nav__avatar" src={user} width="32" height="32" alt="" />
            <span className="user-nav__email">oliver.conner@gmail.com</span>
            <span className="user-nav__count" aria-label="В избранном: 3">3</span>
          {/* </div> */}
        </NavLink>

        <NavLink to="/login" className="user-nav__link user-nav__link--signout">
          {/* <div aria-label="Пользователь"> */}
            <span className="user-nav__label">Sign out</span>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8 4H4v12h4M12 6l4 4-4 4M16 10H8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          {/* </div> */}
        </NavLink>

      </div >
    </header >
  );
}