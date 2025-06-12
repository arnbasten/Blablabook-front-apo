// Components
import Header from './components/Header/Header';
import Presentation from './Pages/Homepage/Presentation/Presentation';
import BookList from './Pages/Homepage/BookList/BookList';
import Footer from './components/Footer/Footer';
// Stylesheets
import './App.css';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Presentation />
          <Routes>
          {/* <Presentation /> */}
          <Route path="/" element={<Presentation /> } /> 
          {/* Books section */}
          <BookList />
          <Route path="/" element={<BookList />} /> 
          <Route path="/login" element={<LoginPage />} /> 
          {/* décoration */}
          {/* <div className='bar yellow'></div>
          <div className='bar red'></div>
          <div className='bar green'></div> */}
      </main>
      <Footer />
    </>
  );
}
