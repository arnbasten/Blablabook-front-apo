// Stylesheets
import './MobileMenu.css';

type MobileMenuProps = {
  toggleMenu: () => void;
};

export default function MobileMenu({ toggleMenu }: MobileMenuProps) {
  return (
    <img
      className='header-mobile-menu'
      onClick={toggleMenu}
      src='/src/assets/menu_logo.svg'
      alt='menu'
    />
  );
}
