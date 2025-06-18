import { useEffect, useState } from 'react';
import * as api from '../../services/api';
// Components
import Bars from '../../components/BarsMobile/Bars';
import Button from '../../components/Button/Button';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../components/SearchBar/SearchBar';
// Stylesheets
import './List.css';

export default function List() {
  const [userLists, setUserLists] = useState([]);
  // TODO: continuer le get Lists
  useEffect(() => {
    async function fetchBooks() {
      try {
        const data = await api.getUserLists();
        setUserLists(data);
        console.log(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchBooks();
  }, []);

  return (
    <>
      {/* decoration */}
      <Bars />
      <main className='main-container'>
        <DeskYellowBar />
        <h1 className='list-title'>Nom de la liste</h1>
        <div className='search-container'>
          <SearchBar
            placeholder='Rechercher un livre dans ma liste'
            additionalClassName='list-search'
          />
          <Button type='button' additionalClassName='chose-lists-button'>
            Mes listes
          </Button>
        </div>

        <section className='results-section'>
          <ul>
            {/* {filteredBooks.map((book) => (
                      <li key={book.id}>
                        <BookCard
                          book={book}
                          additionalTitleClassName='researched-book-title'
                          additionalContainerClassName='researched-book-card'
                        />
                      </li>
                    ))} */}
          </ul>
        </section>
      </main>
    </>
  );
}
