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
