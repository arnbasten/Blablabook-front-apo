import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
// Context
import { useAuth } from '../../context/UserContext';
// Stylesheets
import './Header.css';
import MobileMenu from '../MobileMenu/MobileMenu';

export default function Header() {
  const [inputValue, setInputValue] = useState<string>('');
  const navigate = useNavigate();

  const { user } = useAuth();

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
        {/* TODO: mobile menu */}
        <MobileMenu />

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
            <img
              className='user-menu-icon'
              src='src/assets/icons/user_icon.svg'
              alt=''
            />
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
      </div>
    </header>
  );
}
