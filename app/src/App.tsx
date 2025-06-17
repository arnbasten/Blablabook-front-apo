import { Route, Routes } from 'react-router-dom';
// Components
import ResetScroll from './components/ResetScroll';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Homepage from './Pages/Homepage/Homepage';
import Register from './Pages/Register/Register';
import BookDetails from './Pages/BookDetails/BookDetails';
import SearchResult from './Pages/SearchResults/SearchResults';
// Stylesheets
import './App.css';

export default function App() {
  return (
    <div className='app-container'>
      <ResetScroll />
      <Header />
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/register' element={<Register />} />
        {/* TODO: changer route */}
        <Route path='/details' element={<BookDetails />} />
        <Route path='/results' element={<SearchResult />} />
      </Routes>
      <Footer />
    </div>
  );
}
