// Components
import Bars from "../../components/BarsMobile/Bars";
import DeskYellowBar from "../../components/DeskYellowBar/DeskYellowBar";
import SearchBar from "../../components/SearchBar/SearchBar";

// Stylesheets
import './MyLibrary.css';

// Types


export default function MyLibrary() {
  
  return (
    <>
    {/* decoration */}
      <Bars />
      <SearchBar />
      <main className='main-container'>
        <DeskYellowBar />
        <section className='main-title'>
          <h1>Bienvenue "Prénom" dans votre bibliothèque</h1>
          <button 
            type="submit" 
            className='create-list-btn'>Créer une liste
          </button>

        </section>
        {/* my lists section */}
        <section>
          <ul className='my-lists-container'>
            <li className='my-list'>              
              <h2 className='list-title-mobile'>Nom de la liste</h2>
              <span className='desk-list-title'>Nom de la liste</span>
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
              <span className='desk-list-title'>Nom de la liste</span>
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