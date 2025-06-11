import './BookCard.css';

export default function BookCard() {
  return (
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
  );
}
