import { useState } from 'react';
import * as api from '../../../services/api';
// Stylesheets
import './RegisterForm.css';
import { useNavigate } from 'react-router-dom';

export default function RegisterForm() {
  // Variable d'état pour stocker les erreurs de chaque champs
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    // Recuperation des champs du formulaire
    const lastname = formData.get('lastname');
    const firstname = formData.get('firstname');
    const pseudo = formData.get('pseudo');
    const email = formData.get('email');
    const emailCheck = formData.get('email-check');
    const password = formData.get('password');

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

    // creation de user
    const newUser = { lastname, firstname, pseudo, email, password };

    api.handleRegister(newUser);

    //Reset le formulaire
    e.target.reset();

    // Rediriger vers la page connexion
    navigate('/login');
  }

  return (
    <form onSubmit={handleSubmit} className='form-container'>
      <div className='input-card'>
        <label htmlFor='lastname'>Nom</label>
        <div>
          {errors.lastname ? (
            <input
              className='input-error'
              type='text'
              id='lastname'
              name='lastname'
            />
          ) : (
            <input
              className='input'
              type='text'
              id='lastname'
              name='lastname'
            />
          )}
          {errors.lastname ? (
            <p className='error-message'>{errors.lastname}</p>
          ) : (
            <p className='no-message'>pas de message d'erreur</p>
          )}
        </div>
      </div>
      <div className='input-card'>
        <label htmlFor='firstname'>Prénom</label>
        <div>
          {errors.firstname ? (
            <input
              className='input-error'
              type='text'
              id='firstname'
              name='firstname'
            />
          ) : (
            <input
              className='input'
              type='text'
              id='firstname'
              name='firstname'
            />
          )}
          {errors.firstname ? (
            <p className='error-message'>{errors.firstname}</p>
          ) : (
            <p className='no-message'>pas de message d'erreur</p>
          )}
        </div>
      </div>
      <div className='input-card'>
        <label htmlFor='pseudo'>Pseudo</label>
        <div>
          {errors.pseudo ? (
            <input
              className='input-error'
              type='text'
              id='pseudo'
              name='pseudo'
            />
          ) : (
            <input className='input' type='text' id='pseudo' name='pseudo' />
          )}
          {errors.pseudo ? (
            <p className='error-message'>{errors.pseudo}</p>
          ) : (
            <p className='no-message'>pas de message d'erreur</p>
          )}
        </div>
      </div>
      <div className='input-card'>
        <label htmlFor='email'>Email</label>
        <div>
          {errors.email ? (
            <input
              className='input-error'
              type='email'
              id='email'
              name='email'
            />
          ) : (
            <input className='input' type='email' id='email' name='email' />
          )}
          {errors.email ? (
            <p className='error-message'>{errors.email}</p>
          ) : (
            <p className='no-message'>pas de message d'erreur</p>
          )}
        </div>
      </div>
      <div className='input-card'>
        <label htmlFor='email-check'>Confirmation email</label>
        <div>
          {errors.emailCheck ? (
            <input
              className='input-error'
              type='email'
              id='email-check'
              name='email-check'
            />
          ) : (
            <input
              className='input'
              type='email'
              id='email-check'
              name='email-check'
            />
          )}
          {errors.emailCheck ? (
            <p className='error-message'>{errors.emailCheck}</p>
          ) : (
            <p className='no-message'>pas de message d'erreur</p>
          )}
        </div>
      </div>
      <div className='input-card'>
        <label htmlFor='password'>Mot de passe</label>
        <div>
          {errors.password ? (
            <input
              className='input-error'
              type='password'
              id='password'
              name='password'
            />
          ) : (
            <input
              className='input'
              type='password'
              id='password'
              name='password'
            />
          )}
          {errors.password ? (
            <p className='error-message'>{errors.password}</p>
          ) : (
            <p className='no-message'>pas de message d'erreur</p>
          )}
        </div>
      </div>
      <button type='submit' className='form-button'>
        Valider
      </button>
    </form>
  );
}
