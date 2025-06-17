import './LoginPage.css';
import { handleLogin } from '../../services/api';
import { useAuth } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';

export default function Login() {
  const { fetchUserData } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    if (!email || !password) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    const data = await handleLogin(email, password);

    localStorage.setItem('token', data.token);

    // On récupère les données de l'utilisateur et on les stocke dans le contexte
    fetchUserData();

    navigate('/');
  }
  return (
    <main className='main-container'>
      <div className='bar yellow'></div>
      <div className='bar red'></div>
      <div className='bar green'></div>
      <div className='img-container'>
        <div className='bar desk_yellow'></div>
        {/* <img className="login-page-img" src="src/assets/arif-riyanto-UD9nADGj2mc-unsplash (1).jpg" alt="Une femme cherche un livre" /> */}
        <div className='bar desk_green'></div>
      </div>
      <div className='login-page-text'>
        <h1>Connectez-vous</h1>
        <p>Tous les champs sont obligatoires</p>
        <form onSubmit={handleSubmit}>
          <label>
            <span>Email</span>
            <input name='email' type='email' required autoComplete='email' />
          </label>
          <label>
            <span>Mot de passe</span>
            <input
              name='password'
              type='password'
              required
              autoComplete='current-password'
            />
          </label>
          <Button type='submit'>Se connecter</Button>
        </form>
      </div>
    </main>
  );
}
