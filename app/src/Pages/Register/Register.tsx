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
        </div>
        <section className='right-container'>
          <h1 className='form-title'>Inscrivez-vous</h1>
          <p className='form-info'>Tous les champs sont obligatoires</p>
          {/* form */}
          <form className='form-container'>
            <div className='input-card'>
              <label htmlFor='lastname'>Nom</label>
              <input type='text' id='lastname' name='lastname' />
            </div>
            <div className='input-card'>
              <label htmlFor='firstname'>Prénom</label>
              <input type='text' id='firstname' name='firstname' />
            </div>
            <div className='input-card'>
              <label htmlFor='pseudo'>Pseudo</label>
              <input type='text' id='pseudo' name='pseudo' />
            </div>
            <div className='input-card'>
              <label htmlFor='email'>Email</label>
              <input type='email' id='email' name='email' />
            </div>
            <div className='input-card'>
              <label htmlFor='email-check'>Confirmation email</label>
              <input type='email' id='email-check' name='email-check' />
            </div>
            <div className='input-card'>
              <label htmlFor='password'>Mot de passe</label>
              <input type='password' id='password' name='password' />
            </div>
            <button className='form-button'>Valider</button>
          </form>
        </section>
      </main>
    </>
  );
}
