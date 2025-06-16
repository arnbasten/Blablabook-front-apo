// Components
import Bars from '../../components/BarsMobile/Bars';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../components/SearchBar/SearchBar';
// Stylesheets
import './Book.css';

export default function Book() {
  return (
    <>
      {/* decoration */}
      <Bars />
      <main className='main-container'>
        <DeskYellowBar />
        <div>
          <SearchBar />
          <section className='book-details-container'>
            <div className='book-cover'>
              <img
                src='https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1677027535i/7285601.jpg'
                alt=''
              />
            </div>
            <div className='book-info'>
              <h1 className='book-title'>The Hunger Games</h1>
              <p className='book-author'>Suzanne Collins</p>
              <p>Edition: Première édition</p>
              <p>Année: 2008</p>
              <div className='rating'>
                <p className='rating-number'></p>
              </div>
              <a href='' className='review-quantity'>
                2 avis
              </a>
              <div className='button-container'>
                <button>Laisser un avis</button>
                <button>À lire</button>
                <button>Ajouter à une liste</button>
              </div>
              <p className='book-description'>
                Un roman dystopique où des adolescents doivent s’affronter dans
                une arène télévisée.
              </p>
              <p className='book-genres'>Genres</p>
            </div>
          </section>
          <section className='reviews-container'>
            <h2 className='reviews-title'>Avis</h2>
            <hr />
            <article className='review-card'>
              <h3 className='review-pseudo'>Pseudo</h3>
              <p className='review-date'>Posté le 16/06/2025</p>
              <div className='review-rating'></div>
              <p className='review-content'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                rutrum, purus sed semper convallis, nisl erat interdum velit,
                non vestibulum enim lorem non sem. Donec porta at arcu id
                semper. Vestibulum porta ultricies hendrerit. Nunc ac leo vitae
                leo mattis interdum ultricies sit amet velit. Suspendisse id
                commodo magna, ac vehicula augue. Suspendisse convallis
                fringilla dui. Pellentesque eget convallis elit. Cras dapibus
                pretium accumsan.
              </p>
              <hr />
            </article>
            <article className='review-card'>
              <h3 className='review-pseudo'>Pseudo</h3>
              <p className='review-date'>Posté le 16/06/2025</p>
              <div className='review-rating'></div>
              <p className='review-content'>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla
                rutrum, purus sed semper convallis, nisl erat interdum velit,
                non vestibulum enim lorem non sem. Donec porta at arcu id
                semper. Vestibulum porta ultricies hendrerit. Nunc ac leo vitae
                leo mattis interdum ultricies sit amet velit. Suspendisse id
                commodo magna, ac vehicula augue. Suspendisse convallis
                fringilla dui. Pellentesque eget convallis elit. Cras dapibus
                pretium accumsan.
              </p>
              <hr />
            </article>
          </section>
        </div>
      </main>
    </>
  );
}
