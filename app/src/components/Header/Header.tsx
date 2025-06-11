import './Header.css';

export default function Header() {
  return (
    <header>
      <div className='header-nav'>
        <img
          className='header-logo'
          src='src/assets/BlaBlaBook_logo1.svg'
          alt='logo'
        />
        <img
          className='header-menu'
          src='src/assets/menu_logo.svg'
          alt='menu'
        />
        {/* desktop version */}
        <div className='header-nav-desktop'>
          <div className='search-bar-container'>
            <input
              className='search-bar'
              type='text'
              placeholder='Rechercher un livre'
            />
            <img
              className='search-icon'
              src='src/assets/icons/search_24dp_CE6852_FILL0_wght400_GRAD0_opsz24.svg'
              alt=''
            />
          </div>
          <button className='nav-button'>Se connecter</button>
          <button className='nav-button'>S'inscrire</button>
        </div>
      </div>
    </header>
  );
}
