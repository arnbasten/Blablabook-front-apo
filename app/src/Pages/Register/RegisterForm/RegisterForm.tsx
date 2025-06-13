import { useState } from 'react';
import * as api from '../../../services/api';
// Stylesheets
import './RegisterForm.css';

export default function RegisterForm() {
  // Variable d'état pour stocker les erreurs de chaque champs
  const [errors, setErrors] = useState({});

  function handleSubmit(formData) {
    // Recuperation des champs du formulaire
    const lastname = formData.get('lastname');
    const firstname = formData.get('firstname');
    const pseudo = formData.get('pseudo');
    const email = formData.get('email');
    const emailCheck = formData.get('email-check');
    const password = formData.get('password');

    const fields = [lastname, firstname, pseudo, email, emailCheck, password];

    const newErrors = {};

    // Confirmation de l'email renseigné
    if (email !== emailCheck) {
      newErrors.email = 'Les emails ne sont pas identiques';
      newErrors.emailCheck = 'Les emails ne sont pas identiques';
    }
    // verification pour s'assurer que tous les champs sont remplis
    if (!lastname.trim()) newErrors.lastname = 'Le nom est requis.';
    if (!firstname.trim()) newErrors.firstname = 'Le prénom est requis.';
    if (!pseudo.trim()) newErrors.pseudo = 'Le pseudo est requis.';
    if (!email.trim()) newErrors.email = "L'email est requis.";
    if (!emailCheck.trim())
      newErrors.emailCheck = "La confirmation de l'email est requise.";
    if (!password.trim()) newErrors.password = 'Le mot de passe est requis.';

    // Verifier si présence d'erreurs et si oui, les stocker dans variable d'état
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      console.log(newErrors);
      return;
    }

    // Si tout validé: reset de la variable d'état
    setErrors({});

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
