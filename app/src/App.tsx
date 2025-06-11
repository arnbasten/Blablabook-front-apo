// Components
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
// Stylesheets
import './App.css';

export default function App() {
  return (
    <>
      <Header />
      <main>
        {/* presentation section avec background image*/}
        <section className='presentation-section'>
          <div className='bar desk_yellow'></div>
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
          {/* presentation section avec background blanc transparent*/}
          <div className='presentation-container'>
            {/* presentation image */}
            <div className='presentation-image'>
              {/* <img src='src/assets/presentation_image.svg' alt='presentation' /> */}
            </div>
            <div className='presentation-text'>
              <h1>Plus qu’une Bibliothèque, un Réseau de Lecteurs !</h1>
              <p>
                Gérez votre bibliothèque, trouvez des pépites littéraires, et
                échangez avec une communauté engagée.
              </p>
              <p>
                Pensée pour tous les amoureux des livres. Que vous souhaitiez
                organiser votre bibliothèque personnelle, explorer de nouvelles
                œuvres, ou échanger vos impressions avec une communauté de
                lecteurs passionnés, BlaBlaBook vous offre un espace interactif
                pour enrichir votre expérience littéraire.
              </p>
            </div>
          </div>
          <div className='bar desk_red'></div>
        </section>
        {/* décoration */}
        <div className='bar yellow'></div>
        <div className='bar red'></div>
        <div className='bar green'></div>
        {/* book list section */}
        <section className='books-list-section'>
          <div>
            <h2 className='books-list-title'>Notre sélection</h2>
          </div>
          <div className='books-card-container'>
            {/* decoration bar */}
            <div className='bar yellow'></div>
            <ul>
              <li>
                <article className='book-card-container'>
                  <img
                    className='book-card-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                  <h3 className='book-card-title'>Titre livre</h3>
                  <a className='book-card-review_link' href=''>
                    Avis
                  </a>
                </article>
              </li>
              <li>
                <article className='book-card-container'>
                  <img
                    className='book-card-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                  <h3 className='book-card-title'>Titre livre</h3>
                  <a className='book-card-review_link' href=''>
                    Avis
                  </a>
                </article>
              </li>
              <li>
                <article className='book-card-container'>
                  <img
                    className='book-card-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                  <h3 className='book-card-title'>Titre livre</h3>
                  <a className='book-card-review_link' href=''>
                    Avis
                  </a>
                </article>
              </li>
              <li>
                <article className='book-card-container'>
                  <img
                    className='book-card-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                  <h3 className='book-card-title'>Titre livre</h3>
                  <a className='book-card-review_link' href=''>
                    Avis
                  </a>
                </article>
              </li>
              <li>
                <article className='book-card-container'>
                  <img
                    className='book-card-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                  <h3 className='book-card-title'>Titre livre</h3>
                  <a className='book-card-review_link' href=''>
                    Avis
                  </a>
                </article>
              </li>
              <li>
                <article className='book-card-container'>
                  <img
                    className='book-card-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                  <h3 className='book-card-title'>Titre livre</h3>
                  <a className='book-card-review_link' href=''>
                    Avis
                  </a>
                </article>
              </li>
            </ul>
            {/* decoration bar */}
            <div className='bar yellow2'></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
