import * as api from '../../services/api';

import { useState, useEffect } from 'react';
// Components
import Bars from "../../components/BarsMobile/Bars";
import SearchBar from "../../components/SearchBar/SearchBar";
import Button from '../../components/Button/Button';

// Stylesheets
import './MyLibrary.css';

// Types
import type { UserList } from '../../@types/lists';


export default function MyLibrary() {
  

  return (
    <>
    {/* decoration */}
      <Bars />
      <SearchBar />
      <main className='main-container'>
        <section className='main-title'>
          <h1>Bienvenue {} dans votre bibliothèque</h1>
          {/*<Button /> */}

        </section>
        {/* my lists section */}
        <section>
          <ul className='my-lists-container'>
            <li className='my-list'>              
              <span className='list-title'>Nom de la liste</span>
              <ul className='books-in-list'>
                <li >
                  <img
                    className='book-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                </li>
                <li >
                  <img
                    className='book-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                </li>
              </ul>
            {/* decoration bar */}
            <div className='green2'></div>
            </li>
            <li className='my-list'>              
              <span className='list-title'>Nom de la liste</span>
              <ul className='books-in-list'>
                <li >
                  <img
                    className='book-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                </li>
                <li >
                  <img
                    className='book-cover'
                    src='src/assets/book_covers/a_apollo.jpg'
                    alt=''
                  />
                </li>
              </ul>
            {/* decoration bar */}
            <div className='green2'></div>
            </li>
          </ul>

        </section> 
      </main>
    </>
  )
}