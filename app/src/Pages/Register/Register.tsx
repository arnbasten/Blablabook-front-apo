// Components
import Bars from '../../components/BarsMobile/Bars';
import RegisterForm from './RegisterForm/RegisterForm';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import DeskGreenBar from '../../components/DeskGreenBar/DeskGreenBar';
// Stylesheets
import './Register.css';

export default function Register() {
  return (
    <>
      {/* decoration */}
      <Bars />
      <main className='main-container-register'>
        {/* Background image left block */}
        <div className='left-container'>
          <DeskYellowBar />
          <DeskGreenBar />
        </div>
        <section className='right-container'>
          <h1 className='form-title'>Inscrivez-vous</h1>
          <p className='form-info'>Tous les champs sont obligatoires</p>
          {/* form */}
          <RegisterForm />
        </section>
      </main>
    </>
  );
}
