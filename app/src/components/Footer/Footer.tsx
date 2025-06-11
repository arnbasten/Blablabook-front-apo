import './Footer.css';

export default function Footer() {
  return (
    <footer>
      {/* decoration */}
      <div className='bar red'></div>
      <div className='footer-container'>
        <img
          className='footer-logo'
          src='src/assets/BlaBlaBook_Logo2.svg'
          alt=''
        />
        <div className='footer-links'>
          <a href=''>A Propos</a>
          <a href=''>Mentions Légales</a>
          <a href=''>Politique de confidentialité</a>
          <a href=''>Contact</a>
        </div>
        <div className='footer-links'>
          <a href=''>Accueil</a>
          <a href=''>S'inscrire</a>
          <a href=''>Se connecter</a>
          <a href=''>Mon compte</a>
        </div>
      </div>
      <div className='footer-info'>
        Copyright (c) 2025 - Tous droits réservés
      </div>
    </footer>
  );
}
