import type { Book } from '../../../@types/books';
import './BookCard.css';

export default function BookCard({ book }: BookCardProps) {
  return (
    <article className='book-card-container'>
      <img
        className='book-card-cover'
        src='src/assets/book_covers/a_apollo.jpg'
        alt=''
      />
      <h3 className='book-card-title'>
        {book.title.length > 25 ? book.title.slice(0, 23) + '...' : book.title}
      </h3>
      <a className='book-card-review_link' href=''>
        Avis
      </a>
    </article>
  );
}

interface BookCardProps {
  book: Book;
}
