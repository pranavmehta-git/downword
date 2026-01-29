import { NavLink } from 'react-router-dom';
import './Navigation.css';

export default function Navigation() {
  return (
    <nav className="main-nav">
      <div className="nav-brand">
        <span className="brand-icon">&#x25A6;</span>
        <span className="brand-text">Crossword Gini</span>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end>
            Overview
          </NavLink>
        </li>
        <li>
          <NavLink to="/explore">Explore</NavLink>
        </li>
        <li>
          <NavLink to="/compare">Compare</NavLink>
        </li>
        <li>
          <NavLink to="/methodology">Methodology</NavLink>
        </li>
      </ul>
    </nav>
  );
}
