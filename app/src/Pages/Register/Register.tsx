// Components
import RegisterForm from './RegisterForm/RegisterForm';
// Stylesheets
import './Register.css';

export default function Register() {
  return (
    <>
      {/* TODO: refactor - le mettre dans header */}
      {/* decoration */}
      <div>
        <div className='bar yellow'></div>
        <div className='bar red'></div>
        <div className='bar green'></div>
      </div>
      <main className='main-container'>
        {/* Background image left block */}
        <div className='left-container'>
          <div className='bar desk-yellow'></div>
          <div className='background-image'></div>
          <div className='bar desk-green'></div>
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
