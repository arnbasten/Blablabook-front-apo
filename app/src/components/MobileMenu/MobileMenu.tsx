import { useState } from 'react';
// Stylesheets
import './MobileMenu.css';

export default function MobileMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
    console.log('clicked : ' + isMenuOpen);
  }

  return (
    <>
      <img
        className={`header-mobile-menu ${isMenuOpen ? 'open' : ''}`}
        onClick={toggleMenu}
        src='src/assets/menu_logo.svg'
        alt='menu'
      />

      <nav className={`mobile-menu-nav ${isMenuOpen ? 'active' : ''}`}>
        <img
          className='close-icon'
          onClick={toggleMenu}
          src='src/assets/icons/red-x.svg'
          alt=''
        />
        <ul className='nav-list-container'>
          <li className='nav-link'>Accueil</li>
          <li className='nav-link'>Se connecter</li>
          <li className='nav-link'>S'inscrire</li>
        </ul>
      </nav>
    </>
  );
}
