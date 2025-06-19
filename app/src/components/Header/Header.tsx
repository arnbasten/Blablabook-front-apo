import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
// Context
import { useAuth } from '../../context/UserContext';
// Stylesheets
import './Header.css';
// Components
import MobileMenu from '../MobileMenu/MobileMenu';
import DesktopMenu from '../DesktopMenu/DesktopMenu';

export default function Header() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [inputValue, setInputValue] = useState<string>('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
    console.log('clicked : ' + isMenuOpen);
  }

  function logOutUser() {
    localStorage.removeItem('token');
    window.location.href = '/';
    toggleMenu();
  }

  function handleLogoClick() {
    navigate('/');
  }

  function handleRegisterButton() {
    navigate('/register');
  }

  function handleLoginButton() {
    navigate('/login');
  }

  function handleInputValue(e: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(e.target.value);
  }

  function handleSearchTerm() {
    if (inputValue.trim()) {
      navigate(`/results?searchTerm=${encodeURIComponent(inputValue.trim())}`);
    }
  }

  return (
    <header>
      <div className='header-nav'>
        <img
          className='header-logo'
          src='public/images/BlaBlaBook_logo1.svg'
          alt='logo'
          onClick={handleLogoClick}
        />
        <MobileMenu toggleMenu={toggleMenu} />

        {/* desktop version */}
        <div className='header-nav-desktop'>
          <div className='search-bar-container'>
            <input
              className='search-bar'
              type='text'
              placeholder='Rechercher un livre'
              onChange={handleInputValue}
            />
            <img
              className='search-icon'
              src='src/assets/icons/search_24dp_CE6852_FILL0_wght400_GRAD0_opsz24.svg'
              alt=''
              onClick={handleSearchTerm}
            />
          </div>
          {user ? (
            <DesktopMenu toggleMenu={toggleMenu} />
          ) : (
            <>
              <button className='nav-button' onClick={handleLoginButton}>
                Se connecter
              </button>
              <button className='nav-button' onClick={handleRegisterButton}>
                S'inscrire
              </button>
            </>
          )}
        </div>

        {/* Nav menu */}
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
      </div>
    </header>
  );
}
