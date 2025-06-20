import * as api from '../../services/api';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
// Components
import Bars from '../../components/BarsMobile/Bars';
import Button from '../../components/Button/Button';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../components/SearchBar/SearchBar';
import BookCard from '../Homepage/BookCard/BookCard';
// Stylesheets
import './List.css';
// Types
import type { Book } from '../../@types/books';

export default function List() {
  const { listId } = useParams();

  const [userBooksList, setUserBooksList] = useState<Book[]>([]);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await api.getUserList(listId);
        setUserBooksList(data.books);
        console.log(data.books);
      } catch (error) {
        console.error(error);
      }
    }
    fetchBooks();
  }, [listId]);

  return (
    <>
      {/* decoration */}
      <Bars />
      <main className='main-container-list'>
        <DeskYellowBar />
        <div className='search-container-list'>
          <h1 className='list-title'>Nom de la liste</h1>
          <SearchBar
            placeholder='Rechercher un livre dans ma liste'
            additionalClassName='list-search'
            additionalIconClassName='list-search'
          />
          <Button type='button' additionalClassName='chose-lists-button'>
            Mes listes
          </Button>
        </div>

        <section className='results-section'>
          <ul>
            {userBooksList.map((book) => (
              <li key={book.id}>
                <BookCard book={book} />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
