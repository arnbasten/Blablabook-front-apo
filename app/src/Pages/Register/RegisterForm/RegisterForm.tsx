// Stylesheets
import './RegisterForm.css';

export default function RegisterForm() {
  return (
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
  );
}
