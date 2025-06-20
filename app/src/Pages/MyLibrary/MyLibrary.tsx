import * as api from '../../services/api';
import React, { useEffect, useState } from 'react';
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/UserContext';
// Components
import Bars from '../../components/BarsMobile/Bars';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../components/SearchBar/SearchBar';
import Button from '../../components/Button/Button';
// Stylesheets
import './MyLibrary.css';
// Types
import type { IUserList } from '../../@types/lists';

export default function MyLibrary() {
  const navigate = useNavigate();

  const [lists, setLists] = useState<IUserList[]>([]);
  const [searchResult, setSearchResult] = useState('');
  const [filteredLists, setFilteredLists] = useState<IUserList[]>([]);
  const { user } = useAuth();
  // Modal
  const [isModalOpen, setIsModalOpen] = React.useState(false);

  Modal.setAppElement('#root');

  const customStyles = {
    content: {
      top: '50%',
      left: '50%',
      right: 'auto',
      bottom: 'auto',
      marginRight: '-50%',
      transform: 'translate(-50%, -50%)',
    },
  };

  // Todo: changer en mode toggle?
  function openModal() {
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
  }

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

  // Creation d'une liste
  async function createList(formData: FormData): Promise<void> {
    const name = formData.get('name') as string;
    const data = name;
    console.log(data);
    closeModal();
    window.location.href = '/library';

    const create = await api.createUserList(data);
    console.log(create);
  }

  return (
    <>
      {/* decoration */}
      <Bars />
      <main className='main-container-library'>
        <DeskYellowBar />
        <section className='main-title'>
          <SearchBar
            onChange={handleListSearch}
            onClick={getFilteredLists}
            placeholder='Rechercher une liste'
            additionalClassName='lists'
          />
          {user && <h1>Bienvenue {user.pseudo} dans votre bibliothèque</h1>}
          <Button onClick={openModal} type='submit' className='create-list-btn'>
            Créer une liste
          </Button>
          <button className='create-list-btn-mobile'>
            <img
              className='create-list-icon-mobile'
              src='src/assets/icons/plus_sign.svg'
              alt=''
            />
          </button>
          {/* MODAL Créer liste */}
          <Modal
            isOpen={isModalOpen}
            onRequestClose={closeModal}
            style={customStyles}
            contentLabel='Example Modal'
          >
            <h2>Créer une liste</h2>
            <button onClick={closeModal}>close</button>

            <form action={createList}>
              <label htmlFor='name'>Nom de la liste :</label>
              <input id='name' type='text' name='name' />
              <Button type='submit'>Créer</Button>
            </form>
          </Modal>
        </section>
        {/* my lists section */}
        <section>
          <ul className='my-lists-container'>
            {lists.length === 0 ? (
              <h3 className='no-lists-message'>
                Vous n'avez pas encore créé des listes
              </h3>
            ) : (
              filteredLists.map((list) => (
                <li key={list.id} className='list-container'>
                  <div className='green-library'></div>
                  <div className='green2'></div>
                  <h2 className='list-title-mobile'>{list.name}</h2>
                  <div
                    onClick={() => {
                      navigate(`/list/${list.id}`);
                    }}
                    className='my-list'
                  >
                    <span className='desk-list-title'>{list.name}</span>
                    <ul className='books-in-list'>
                      {list.books.map((book) => (
                        <li key={book.id}>
                          <img
                            className='book-cover'
                            src={book.picture}
                            alt=''
                          />
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))
            )}
          </ul>
        </section>
      </main>
    </>
  );
}
