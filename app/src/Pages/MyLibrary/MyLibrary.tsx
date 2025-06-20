import * as api from '../../services/api';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/UserContext';
// Components
import Bars from '../../components/BarsMobile/Bars';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../components/SearchBar/SearchBar';
// Stylesheets
import './MyLibrary.css';
// Types
import type { IUserList } from '../../@types/lists';

export default function MyLibrary() {
  const [lists, setLists] = useState<IUserList[]>([]);
  const [searchResult, setSearchResult] = useState('');
  const [filteredLists, setFilteredLists] = useState<IUserList[]>([]);

  const { user } = useAuth();

  useEffect(() => {
    async function fetchLists() {
      try {
        const data = await api.getUserLists();
        setLists(data);
        setFilteredLists(data);
        console.log(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchLists();
  }, []);

  function handleListSearch(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setSearchResult(value);
    console.log(value);
  }

  // Fonction pour filtrer le tableau Lists avec le résultat de la recherche
  function getFilteredLists() {
    if (searchResult.trim() === '') {
      setFilteredLists(lists);
    } else {
      const result = lists.filter((list) =>
        list.name.toLowerCase().includes(searchResult.toLowerCase())
      );
      console.log(result);
      setFilteredLists(result);
    }
  }

  return (
    <>
      {/* decoration */}
      <Bars />
      <main className='main-container-library'>
        <DeskYellowBar />
        <section className='main-title'>
          {/* {TODO: ajouter onChange, onClick} */}
          <SearchBar
            onChange={handleListSearch}
            onClick={getFilteredLists}
            placeholder='Rechercher une liste'
            additionalClassName='lists'
          />
          {/* TODO: dynamiser pseudo user */}
          {user && <h1>Bienvenue {user.pseudo} dans votre bibliothèque</h1>}
          <button type='submit' className='create-list-btn'>
            Créer une liste
          </button>
          <button className='create-list-btn-mobile'>
            <img
              className='create-list-icon-mobile'
              src='src/assets/icons/plus_sign.svg'
              alt=''
            />
          </button>
        </section>
        {/* my lists section */}
        <section>
          <ul className='my-lists-container'>
            {filteredLists.map((list) => (
              <li key={list.id} className='list-container'>
                <div className='green-library'></div>
                <div className='green2'></div>
                <h2 className='list-title-mobile'>{list.name}</h2>
                <div className='my-list'>
                  <span className='desk-list-title'>{list.name}</span>
                  <ul className='books-in-list'>
                    {list.books.map((book) => (
                      <li key={book.id}>
                        <img className='book-cover' src={book.picture} alt='' />
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
