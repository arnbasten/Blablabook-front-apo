import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { useAuth } from './context/UserContext';
// Components
import ResetScroll from './components/ResetScroll';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Homepage from './Pages/Homepage/Homepage';
import Register from './Pages/Register/Register';
import Book from './Pages/Book/Book';
// import BookDetails from './Pages/BookDetails/BookDetails';
import Login from './Pages/LoginPage/LoginPage';
import SearchResult from './Pages/SearchResults/SearchResults';
import MyLibrary from './Pages/MyLibrary/MyLibrary';
import List from './Pages/List/List';

// Stylesheets
import './App.css';

export default function App() {
  const { fetchUserData } = useAuth();

  useEffect(() => {
    if (localStorage.getItem('token')) {
      fetchUserData();
    }
  }, []);

  return (
    <div className='app-container'>
      <ResetScroll />
      <Header />
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        {/* TODO: changer route */}
        <Route path='/details/:bookId' element={<Book />} />
        {/* <Route path='/details' element={<BookDetails />} /> */}
        <Route path='/results' element={<SearchResult />} />
        <Route path='/library' element={<MyLibrary />} />
        <Route path='/list/:listId' element={<List />} />
      </Routes>
      <Footer />
    </div>
  );
}
