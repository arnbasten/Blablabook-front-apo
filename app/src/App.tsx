import './App.css';

export default function App() {
  return (
    <>
      <header>
        <img src='src/assets/BlaBlaBook_logo.svg' alt='logo' />
        <img src='src/assets/menu_logo.svg' alt='menu' />
        <input type='text' placeholder='Rechercher un livre' />
      </header>
      <main>
        {/* presentation section */}
        <section>
          {/* presentation image */}
          <div>
            <div>
              <h1>Plus qu’une Bibliothèque, un Réseau de Lecteurs !</h1>
              <p>
                Gérez votre bibliothèque, trouvez des pépites littéraires, et
                échangez avec une communauté engagée. 
              </p>
              <p>
                Pensée pour tous les amoureux des livres. Que vous souhaitiez
                organiser votre bibliothèque personnelle, explorer de nouvelles
                œuvres, ou échanger vos impressions avec une communauté de
                lecteurs passionnés, BlaBlaBook vous offre un espace interactif
                pour enrichir votre expérience littéraire.
              </p>
              {/* décoration */}
              <div></div>
              <div></div>
              <div></div>
            </div>
          </div>
        </section>
        {/* book list section */}
        <section>
          <div>
            <h2>Notre sélection</h2>
          </div>
          <div>
            <ul>
              <li>
                <article>
                  <img src='src/assets/book_covers/a_apollo.jpg' alt='' />
                  <h3>Titre livre</h3>
                  <a href=''>Avis</a>
                </article>
              </li>
              <li>
                <article>
                  <img src='src/assets/book_covers/a_apollo.jpg' alt='' />
                  <h3>Titre livre</h3>
                  <a href=''>Avis</a>
                </article>
              </li>
              <li>
                <article>
                  <img src='src/assets/book_covers/a_apollo.jpg' alt='' />
                  <h3>Titre livre</h3>
                  <a href=''>Avis</a>
                </article>
              </li>
              <li>
                <article>
                  <img src='src/assets/book_covers/a_apollo.jpg' alt='' />
                  <h3>Titre livre</h3>
                  <a href=''>Avis</a>
                </article>
              </li>
              <li>
                <article>
                  <img src='src/assets/book_covers/a_apollo.jpg' alt='' />
                  <h3>Titre livre</h3>
                  <a href=''>Avis</a>
                </article>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <footer>
        {/* decoration */}
        <div></div>
        <img src='src/assets/BlaBlaBook_Logo2.svg' alt='' />
        <div>
          <p>A Propos</p>
          <p>Mentions Légales</p>
          <p>Politique de confidentialité</p>
          <p>Contact</p>
        </div>
        <div>
          <p>Accueil</p>
          <p>S'inscrire</p>
          <p>Se Connecter</p>
          <p>Mon compte</p>
        </div>
        <div>Copyright (c) 2025 - Tous droits réservés</div>
      </footer>
    </>
  );
}
