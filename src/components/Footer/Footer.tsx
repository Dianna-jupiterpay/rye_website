import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS, PHONE_DISPLAY, PHONE_HREF, ROUTES, TAGLINE } from '../../data/site';
import './Footer.css';
import ryeLogo from '../../assets/Final_Blue.svg';

const YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__columns">
          <div className="site-footer__brand">
            <div className="site-footer__logo">  <img src={ryeLogo} alt="RYE" /></div>
            <p className="site-footer__tagline">{TAGLINE}</p>
            <a className="site-footer__phone" href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </a>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div className="site-footer__col" key={col.title}>
              <h3 className="site-footer__heading">{col.title}</h3>
              {col.links.map((link) => (
                <Link key={link.label} to={link.to} className="site-footer__link">
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="site-footer__bottom">
          <p>© {YEAR} RyePOS. All rights reserved.</p>
          <p>
            <Link to={ROUTES.privacy}>Privacy</Link> · <Link to={ROUTES.terms}>Terms</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
