import React from 'react';
import './Header.css';
import { ReactComponent as Logo } from './heart.svg';

const menuItems = [
  { name: 'Наше знакомство', target: '#meeting' },
  { name: 'Воспоминания', target: '#memories' },
  // добавьте другие пункты по необходимости
];

function Header() {
  return (
    <header className="site-header">
      <div className="header-content">
        <a href="/" className="logo" aria-label="Home">
          <Logo className="logo-svg" />
        </a>
        <nav className="site-nav">
          <ul>
            {menuItems.map((item, idx) => (
              <li key={idx}>
                <a href={item.target}>{item.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;