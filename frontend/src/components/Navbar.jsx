import React from 'react';

const navItems = [
  ['home', 'Home', '⌂'],
  ['projects', 'Projects', '◈'],
  ['about', 'About', '◌'],
  ['contact', 'Contact', '↗'],
];

export default function Navbar() {
  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <a className="brand" href="#home" aria-label="Go to home">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>MJT<span className="brand-dot">.</span></span>
        </a>
        <div className="nav-pill">
          <span className="nav-liquid" />
          {navItems.map(([href, label, icon]) => (
            <a className="nav-link" href={`#${href}`} key={href}>
              <span className="nav-icon" aria-hidden="true">{icon}</span>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-availability" href="#contact"><span /> Available</a>
      </div>
    </nav>
  );
}
