import * as api from '../../../services/api';
import { useEffect, useState } from 'react';
// Types
import type { Book } from '../../../@types/books';
// Stylesheets
import './BookCard.css';

type BookCardProps = {
  book: Book;
  additionalContainerClassName?: string;
  additionalTitleClassName?: string;
} & React.ComponentPropsWithRef<'button'>;

export default function BookCard(props: BookCardProps) {
  const {
    book,
    additionalContainerClassName = '',
    additionalTitleClassName = '',
    ...rest
  } = props;

  // const [book, setBook] = useState([]);

  // useEffect(() => {
  //   async function fetchBookDetails() {
  //     try {
  //       const data = await api.getBookDetails(bookId);
  //       console.log(data);

  //       setBook(data);
  //     } catch (error) {
  //       console.error(error);
  //     }
  //   }

  //   fetchBookDetails();
  // }, []);

  return (
    <article
      className={`book-card-container ${additionalContainerClassName}`}
      {...rest}
    >
      <img className='book-card-cover' src={book.picture} alt='' />
      <h3 className={`book-card-title ${additionalTitleClassName}`}>
        {book.title.length > 25 ? book.title.slice(0, 23) + '...' : book.title}
      </h3>
      <a className='book-card-review_link' href=''>
        Avis
      </a>
    </article>
  );
}
