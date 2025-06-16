import './SearchBar.css';

export default function SearchBar() {
    return (
        <div className='search-bar-container'>
          <input
            className='search-bar'
            type='text'
            placeholder='Rechercher un livre'
          />
          <img
            className='search-icon'
            src='src/assets/icons/search_24dp_EDCA8E_FILL0_wght400_GRAD0_opsz24-2.svg'
            alt=''
          />
        </div>
    )
}