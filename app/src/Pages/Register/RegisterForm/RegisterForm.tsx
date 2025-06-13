import * as api from '../../../services/api';
// Stylesheets
import './RegisterForm.css';

export default function RegisterForm() {
  function handleSubmit(formData) {
    const lastname = formData.get('lastname');
    const firstname = formData.get('firstname');
    const pseudo = formData.get('pseudo');
    const email = formData.get('email');
    const emailCheck = formData.get('email-check');
    const password = formData.get('password');

    if (email !== emailCheck) {
      console.log('Les emails ne sont pas identiques');
      return;
    }

    if (
      !lastname ||
      !firstname ||
      !pseudo ||
      !email ||
      !emailCheck ||
      !password
    ) {
      console.log('Tous les champs sont obligatoires.');
      return;
    }

    const newUser = { lastname, firstname, pseudo, email, password };

    console.log(newUser);
    api.handleRegister(newUser);
  }

  return (
    <form action={handleSubmit} className='form-container'>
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
      <button type='submit' className='form-button'>
        Valider
      </button>
    </form>
  );
}
