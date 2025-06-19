import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/UserContext';
// Stylesheets
import './MobileMenu.css';

export default function MobileMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // const navigate = useNavigate();
  const { user } = useAuth();

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
    console.log('clicked : ' + isMenuOpen);
  }

  function logOutUser() {
    localStorage.removeItem('token');
    window.location.href = '/';
    toggleMenu();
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
        <div className='nav-pseudo-container'>
          {user ? <p className='menu-user-pseudo'>{user.pseudo}</p> : ''}

          <img
            className='close-icon'
            onClick={toggleMenu}
            src='src/assets/icons/red-x.svg'
            alt=''
          />
        </div>
        <ul className='nav-list-container'>
          <li className='nav-link'>
            <Link
              className='mobile-nav-link'
              onClick={toggleMenu}
              to={{ pathname: '/' }}
            >
              Accueil
            </Link>
          </li>

          {user ? (
            <li className='nav-link'>
              <Link
                className='mobile-nav-link'
                onClick={toggleMenu}
                to={{ pathname: '/library' }}
              >
                Ma bibliothèque
              </Link>
            </li>
          ) : (
            <li className='nav-link'>
              <Link
                className='mobile-nav-link'
                onClick={toggleMenu}
                to={{ pathname: '/login' }}
              >
                Se connecter
              </Link>
            </li>
          )}

          {user && (
            <li className='nav-link'>
              <Link
                className='mobile-nav-link'
                onClick={toggleMenu}
                to={{ pathname: '/profile' }}
              >
                Mes informations
              </Link>
            </li>
          )}

          {user ? (
            <li className='nav-link'>
              <Link
                className='mobile-nav-link'
                onClick={logOutUser}
                // TODO: déconnecter user
                to={{ pathname: '/' }}
              >
                Se déconnecter
              </Link>
            </li>
          ) : (
            <li className='nav-link'>
              <Link
                className='mobile-nav-link'
                onClick={toggleMenu}
                to={{ pathname: '/register' }}
              >
                S'inscrire
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </>
  );
}
