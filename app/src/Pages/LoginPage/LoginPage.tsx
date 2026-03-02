import './LoginPage.css';
import { handleLogin } from '../../services/api';
import { useAuth } from '../../context/UserContext';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/Button/Button';
import DeskGreenBar from '../../components/DeskGreenBar/DeskGreenBar';
import DeskYellowBar from '../../components/DeskYellowBar/DeskYellowBar';
import Bars from '../../components/BarsMobile/Bars';

export default function Login() {
  const { fetchUserData } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    console.log('submit login');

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
    <>
      <Bars />
      <main className='main-container-login'>
        {/* decoration */}
        <div className='img-container'>
          <DeskYellowBar />
          {/* <img className="login-page-img" src="src/assets/arif-riyanto-UD9nADGj2mc-unsplash (1).jpg" alt="Une femme cherche un livre" /> */}
          <DeskGreenBar />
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
    </>
  );
}
