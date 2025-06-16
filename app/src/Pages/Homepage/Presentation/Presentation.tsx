// Components
import DeskYellowBar from '../../../components/DeskYellowBar/DeskYellowBar';
// Stylesheets
import './Presentation.css';

export default function Presentation() {
  return (
    <>
      {/* presentation section avec background image*/}
      <section className='presentation-section'>
        <DeskYellowBar />
        <div className='search-bar-container-homepage'>
          <input
            className='search-bar'
            type='text'
            placeholder='Rechercher un livre'
          />
          <img
            className='search-icon'
            src='src/assets/icons/search_24dp_EDCA8E_FILL0_wght400_GRAD0_opsz24-2.svg'
            alt=''
          />
        </div>
        {/* presentation section avec background blanc transparent*/}
        <div className='presentation-container'>
          {/* presentation image */}
          <div className='presentation-image'>
            {/* <img src='src/assets/presentation_image.svg' alt='presentation' /> */}
          </div>
          <div className='presentation-text'>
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
          </div>
        </div>
        <div className='bar desk_red'></div>
      </section>
    </>
  );
}
