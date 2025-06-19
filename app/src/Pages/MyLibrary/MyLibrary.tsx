// Components
import Bars from '../../components/BarsMobile/Bars';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../components/SearchBar/SearchBar';

// Stylesheets
import './MyLibrary.css';

// Types

export default function MyLibrary() {
  return (
    <>
      {/* decoration */}
      <Bars />
      <main className='main-container-library'>
        <DeskYellowBar />
        <section className='main-title'>
          <SearchBar
            placeholder='Rechercher une liste'
            additionalClassName='lists'
          />
          <h1>Bienvenue "Prénom" dans votre bibliothèque</h1>
          <button type='submit' className='create-list-btn'>
            Créer une liste
          </button>
          <button className='create-list-btn-mobile'>
            <img
              className='create-list-icon-mobile'
              src='src/assets/icons/plus_sign.svg'
              alt=''
            />
          </button>
        </section>
        {/* my lists section */}
        <section>
          <ul className='my-lists-container'>
            {/* TODO: boucle afficher toutes les listes */}
            <li className='list-container'>
              <div className='green-library'></div>
              <div className='green2'></div>
              <h2 className='list-title-mobile'>Nom de la liste</h2>
              <div className='my-list'>
                <span className='desk-list-title'>Nom de la liste</span>
                <ul className='books-in-list'>
                  {/* TODO: boucle pour afficher tous les livres */}

                  <li>
                    <img
                      className='book-cover'
                      src='src/assets/book_covers/a_apollo.jpg'
                      alt=''
                    />
                  </li>
                  <li>
                    <img
                      className='book-cover'
                      src='src/assets/book_covers/a_apollo.jpg'
                      alt=''
                    />
                  </li>
                  <li>
                    <img
                      className='book-cover'
                      src='src/assets/book_covers/a_apollo.jpg'
                      alt=''
                    />
                  </li>
                </ul>
              </div>
            </li>
            <li className='list-container'>
              <div className='green-library'></div>
              <div className='green2'></div>
              <h2 className='list-title-mobile'>Nom de la liste</h2>
              <div className='my-list'>
                <span className='desk-list-title'>Nom de la liste</span>
                <ul className='books-in-list'>
                  {/* TODO: boucle pour afficher tous les livres */}

                  <li>
                    <img
                      className='book-cover'
                      src='src/assets/book_covers/a_apollo.jpg'
                      alt=''
                    />
                  </li>
                  <li>
                    <img
                      className='book-cover'
                      src='src/assets/book_covers/a_apollo.jpg'
                      alt=''
                    />
                  </li>
                  <li>
                    <img
                      className='book-cover'
                      src='src/assets/book_covers/a_apollo.jpg'
                      alt=''
                    />
                  </li>
                </ul>
              </div>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}
