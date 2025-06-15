// Components
import Bars from "../../components/BarsMobile/Bars";
import SearchBar from "../../components/SearchBar/SearchBar";
// Stylesheets
import './Book.css';

export default function Book() {
    return (
        <>
        {/* decoration */}
              <Bars />
              <main className='main-container'>
                <div>
                    <SearchBar />
                    <section className="book-details-container">
                        <img src="https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1677027535i/7285601.jpg" alt="" />
                        <p>TITRE</p>
                        <p>AUTEUR</p>
                        <p>Edition: EDITION</p>
                        <p>Année: ANNEE</p>
                        <button>Laisser un avis</button>
                        <button>À lire</button>
                        <button>Ajouter à une liste</button>
                        <p>Un roman dystopique où des adolescents doivent s’affronter dans une arène télévisée.</p>
                        <p>Genres</p>
                    </section>
                </div>
              </main>
        </>
    )
}