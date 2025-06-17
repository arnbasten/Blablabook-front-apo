// Components
import BookList from './BookList/BookList';
import Presentation from './Presentation/Presentation';
import './Homepage.css';
import Bars from '../../components/BarsMobile/Bars';

export default function Homepage() {
  return (
    <main>
      <Presentation />
      {/* décoration */}
      <Bars />
      {/* Books section */}
      <BookList />
    </main>
  );
}
