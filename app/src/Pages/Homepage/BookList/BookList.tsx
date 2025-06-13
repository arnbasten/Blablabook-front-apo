import * as api from '../../../services/api';
// Components
import { useEffect, useState } from 'react';
import BookCard from '../BookCard/BookCard';
// Stylesheets
import './BookList.css';
// Types
import type { Book } from '../../../@types/books';

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await api.getBooks();
        console.log(data);
        setBooks(data.books);
      } catch (error) {
        console.error(error);
      }
    }
    fetchBooks();
  }, []);

  console.log(books);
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
            {books.map((book) => (
              <li key={book.id}>
                <BookCard book={book} />
              </li>
            ))}

            {/* <li>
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
            </li> */}
          </ul>
          {/* decoration bar */}
          <div className='bar yellow2'></div>
        </div>
      </section>
    </>
  );
}
