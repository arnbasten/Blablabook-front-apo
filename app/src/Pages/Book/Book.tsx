import * as api from '../../services/api';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
// Components
import Bars from '../../components/BarsMobile/Bars';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../components/SearchBar/SearchBar';
// Stylesheets
import './Book.css';
// Types
import type { Book } from '../../@types/books';

export default function Book() {
  const { bookId } = useParams();

  const [book, setBook] = useState<Book>();

  useEffect(() => {
    async function fetchBookDetails() {
      try {
        const data = await api.getBookDetails(bookId as string);
        console.log(data);

        setBook(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchBookDetails();
  }, []);

  return (
    <>
      {/* decoration */}
      <Bars />
      <main className='main-container'>
        <DeskYellowBar />
        <div>
          <SearchBar placeholder='Rechercher un livre' />
          <section className='book-details-container'>
            <img className='cover' src={book?.picture} alt='' />
            {/* <div className='book-cover'></div> */}
            <div className='book-info'>
              <h1 className='book-title'>{book?.title}</h1>
              <p className='book-author'>Suzanne Collins</p>
              <p>Edition: {book?.edition}</p>
              <p>Année: {book?.published_year}</p>
              <div className='rating'>
                <div className='rating-icons-container'>
                  <img
                    className='full-star-icon'
                    src='/src/assets/icons/star.svg'
                    alt=''
                  />
                  <img
                    className='full-star-icon'
                    src='/src/assets/icons/star.svg'
                    alt=''
                  />
                  <img
                    className='full-star-icon'
                    src='/src/assets/icons/star.svg'
                    alt=''
                  />
                  <img
                    className='half-star-icon'
                    src='/src/assets/icons/half_star.svg'
                    alt=''
                  />

                  <img
                    className='empty-star-icon'
                    src='/src/assets/icons/empty_star.svg'
                    alt=''
                  />
                  <p className='rating-number'>3.6</p>
                </div>
                <a href='' className='review-quantity'>
                  2 avis
                </a>
              </div>
              {/* <div className='rating-container'></div> */}
              <div className='button-container'>
                <button>Laisser un avis</button>
                <button>À lire</button>
                <button>Ajouter à une liste</button>
              </div>
              <p className='book-description'>{book?.description}</p>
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
