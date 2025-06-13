// Components
import Header from './components/Header/Header';
import Presentation from './Pages/Homepage/Presentation/Presentation';
import BookList from './Pages/Homepage/BookList/BookList';
import Footer from './components/Footer/Footer';
// Stylesheets
import './App.css';
// Hooks
import { useEffect, useState } from 'react';

export default function App() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch('http://localhost:4000/api/books')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Server error');
        }
        return res.json();
      })
      .then((data) => {
        console.log(data);

        setBooks(data);
      });
  }, []);

  return (
    <>
      <Header />
      <main>
        <Presentation />
        {/* décoration */}
        <div className='bar yellow'></div>
        <div className='bar red'></div>
        <div className='bar green'></div>
        {/* Books section */}
        <BookList />
      </main>
      <Footer />
    </>
  );
}
