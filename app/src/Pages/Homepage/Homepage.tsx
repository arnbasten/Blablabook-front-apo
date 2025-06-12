// Components
import BookList from "./BookList/BookList";
import Presentation from "./Presentation/Presentation";
import './Homepage.css';

export default function Homepage() {
    return (
      <main>
        <Presentation />
        {/* décoration */}
        <div className='bar yellow'></div>
        <div className='bar red'></div>
        <div className='bar green'></div>
        {/* Books section */}
        <BookList />
      </main>
    )
}