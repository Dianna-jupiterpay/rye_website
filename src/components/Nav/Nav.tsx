import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import ButtonLink from '../Button/ButtonLink';
import { NAV_ITEMS, PHONE_DISPLAY, PHONE_HREF, ROUTES } from '../../data/site';
import './Nav.css';
import ryeLogo from '../../assets/Final_Blue.svg';

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <p className="site-header__bar">
        Need help? Real people answer at <a href={PHONE_HREF}>{PHONE_DISPLAY}</a>
      </p>

      <nav className="site-nav" aria-label="Main">
        <Link to={ROUTES.home} className="site-nav__logo" aria-label="Rye home" onClick={closeMenu}>
         <img src={ryeLogo} alt="RYE" />
        </Link>

        <button
          type="button"
          className="site-nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-nav-links"
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <div id="site-nav-links" className={`site-nav__links${menuOpen ? ' is-open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={closeMenu}
              className={({ isActive }) => `site-nav__link${isActive ? ' is-active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <ButtonLink to={ROUTES.demo} size="sm" className="site-nav__cta">
          Book a demo
        </ButtonLink>
      </nav>
    </header>
  );
}
