import './DesktopMenu.css';

type DesktopMenuProps = {
  toggleMenu: () => void;
};

export default function DesktopMenu({ toggleMenu }: DesktopMenuProps) {
  return (
    <img
      className='user-menu-icon'
      onClick={toggleMenu}
      src='/src/assets/icons/user_icon.svg'
      alt=''
    />
  );
}
