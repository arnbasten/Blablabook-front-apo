import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Components
import DeskYellowBar from '../../../components/DeskYellowBar/DeskYellowBar';
import SearchBar from '../../../components/SearchBar/SearchBar';
// Stylesheets
import './Presentation.css';

export default function Presentation() {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState<string>('');

  function handleInputValue(e: React.ChangeEvent<HTMLInputElement>) {
    setInputValue(e.target.value);
  }

  function handleSearchTerm() {
    if (inputValue.trim()) {
      navigate(`/results?searchTerm=${encodeURIComponent(inputValue.trim())}`);
    }
  }
  return (
    <>
      {/* presentation section avec background image*/}
      <section className='presentation-section'>
        <DeskYellowBar />
        <SearchBar
          placeholder='Rechercher un livre'
          additionalClassName='homepage'
          onChange={handleInputValue}
          onClick={handleSearchTerm}
        />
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
