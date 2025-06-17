// Components
import Bars from '../../components/BarsMobile/Bars';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
// Stylesheets
import './SearchResults.css';

export default function SearchResult() {
  return (
    <>
      {/* décoration */}
      <Bars />
      <main className='main-container'>
        <DeskYellowBar />
        <h1 className='results-title'>Résultats de la recherche</h1>
        <section className='results-section'></section>
      </main>
    </>
  );
}
