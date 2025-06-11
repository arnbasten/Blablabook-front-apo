// Components
import BookCard from '../BookCard/BookCard';
// Stylesheets
import './BookList.css';

export default function BookList() {
  return (
    <>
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
              <BookCard />
            </li>
            <li>
              <BookCard />
            </li>
            <li>
              <BookCard />
            </li>
            <li>
              <BookCard />
            </li>
            <li>
              <BookCard />
            </li>
            <li>
              <BookCard />
            </li>
          </ul>
          {/* decoration bar */}
          <div className='bar yellow2'></div>
        </div>
      </section>
    </>
  );
}
