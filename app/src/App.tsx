// Components
import Header from './components/Header/Header';
import Homepage from './Pages/Homepage/Homepage';
import LoginPage from './Pages/LoginPage/LoginPage';
import Footer from './components/Footer/Footer';

import { Route, Routes } from 'react-router';
// Stylesheets
import './App.css';

export default function App() {
  return (
    <>
      <Header />
      <main>
          <Routes>
          
          <Route path="/" element={<Homepage /> } /> 
          
          <Route path="/login" element={<LoginPage />} /> 
          {/* décoration */}
          {/* <div className='bar yellow'></div>
          <div className='bar red'></div>
          <div className='bar green'></div> */}
          </Routes>
      </main>
      <Footer />
    </>
  );
}
