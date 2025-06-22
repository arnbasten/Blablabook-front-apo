import * as api from '../../services/api';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// Components
import Bars from '../../components/BarsMobile/Bars';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../components/SearchBar/SearchBar';
import BookCard from '../Homepage/BookCard/BookCard';
// Stylesheets
import './SearchResults.css';
// Types
import type { Book } from '../../@types/books';

export default function SearchResult() {
  const query = useQuery();
  const navigate = useNavigate();

  const searchTerm = query.get('searchTerm') || '';
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [inputValue, setInputValue] = useState<string>(searchTerm);

  function useQuery() {
    return new URLSearchParams(useLocation().search);
  }

  function handleInputValue(e: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(e.target.value);
  }

  function handleSearchTerm() {
    if (inputValue.trim()) {
      navigate(`/results?searchTerm=${encodeURIComponent(inputValue.trim())}`);
    }
  }

  useEffect(() => {
    async function fetchFilteredBooks() {
      try {
        const data = await api.getFilteredBooks(searchTerm);
        setFilteredBooks(data.books);
        console.log(data.books);
      } catch (error) {
        console.error(error);
      }
    }

    fetchFilteredBooks();
  }, [searchTerm]);

  return (
    <>
      {/* décoration */}
      <Bars />
      <main className='main-container-results'>
        <DeskYellowBar />
        <h1 className='results-title'>Résultats de la recherche</h1>
        <SearchBar
          placeholder='Rechercher un livre'
          onChange={handleInputValue}
          onClick={handleSearchTerm}
        />
        <section className='results-section'>
          <ul>
            {filteredBooks.map((book) => (
              <li key={book.id}>
                <BookCard
                  onClick={() => {
                    navigate(`/details/${book.id}`);
                  }}
                  book={book}
                  additionalTitleClassName='researched-book-title'
                  additionalContainerClassName='researched-book-card'
                />
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
