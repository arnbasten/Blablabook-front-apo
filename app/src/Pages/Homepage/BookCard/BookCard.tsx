import type { Book } from '../../../@types/books';
import './BookCard.css';

type BookCardProps = {
  book: Book;
  additionalClassName?: string;
};

export default function BookCard(props: BookCardProps) {
  const { book, additionalClassName = '' } = props;

  return (
    <article className={`book-card-container ${additionalClassName}`}>
      <img className='book-card-cover' src={book.picture} alt='' />
      <h3 className='book-card-title'>
        {book.title.length > 25 ? book.title.slice(0, 23) + '...' : book.title}
      </h3>
      <a className='book-card-review_link' href=''>
        Avis
      </a>
    </article>
  );
}
