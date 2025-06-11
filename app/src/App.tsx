// Components
import Header from './components/Header/Header';
import Presentation from './components/Presentation/Presentation';
import Footer from './components/Footer/Footer';
// Stylesheets
import './App.css';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Presentation />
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
