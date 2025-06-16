import { Link, useNavigate } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const navigate = useNavigate();

  function handleLogoClick() {
    navigate('/');
  }
  return (
    <footer>
      {/* decoration */}
      <div className='bar red'></div>
      <div className='footer-container'>
        <img
          className='footer-logo'
          src='src/assets/BlaBlaBook_Logo2.svg'
          alt=''
          onClick={handleLogoClick}
        />
        <div className='footer-links'>
          <Link className='link' to={{ pathname: '' }}>
            A Propos
          </Link>
          <Link className='link' to={{ pathname: '' }}>
            Mentions Légales
          </Link>
          <Link className='link' to={{ pathname: '' }}>
            Politique de confidentialité
          </Link>
          <Link className='link' to={{ pathname: '' }}>
            Contact
          </Link>
        </div>
        <div className='footer-links'>
          <Link className='link' to={{ pathname: '/' }}>
            Accueil
          </Link>
          <Link className='link' to={{ pathname: '/register' }}>
            S'inscrire
          </Link>
          <Link className='link' to={{ pathname: '/login' }}>
            Se connecter
          </Link>
          <Link className='link' to={{ pathname: '' }}>
            Mon compte
          </Link>
        </div>
      </div>
      <div className='footer-info'>
        Copyright (c) 2025 - Tous droits réservés
      </div>
    </footer>
  );
}
