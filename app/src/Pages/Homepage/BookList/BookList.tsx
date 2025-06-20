import * as api from '../../../services/api';
import { useNavigate } from 'react-router-dom';
// Components
import { useEffect, useState } from 'react';
import BookCard from '../BookCard/BookCard';
// Stylesheets
import './BookList.css';
// Types
import type { Book } from '../../../@types/books';

export default function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await api.getBooks();
        setBooks(data.books);
      } catch (error) {
        console.error(error);
      }
    }
    fetchBooks();
  }, []);

  return (
    <>
      {/* book list section */}
      <section className='books-list-section'>
        <div>
          <h2 className='books-list-title'>Notre sélection</h2>
        </div>
        <div className='books-card-container'>
          {/* decoration bar */}
          <div className='yellow1'></div>
          <ul>
            {books.map((book) => (
              <li key={book.id}>
                <BookCard
                  onClick={() => {
                    navigate(`/details/${book.id}`);
                  }}
                  book={book}
                />
              </li>
            ))}
          </ul>
          {/* decoration bar */}
          <div className='yellow2'></div>
        </div>
      </section>
    </>
  );
}
