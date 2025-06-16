import "./LoginPage.css";

export default function Login() {
  return (
    <main className="main-container">
      <div className='bar yellow'></div>
      <div className='bar red'></div>
      <div className='bar green'></div>
      <div className="img-container">
        <div className='bar desk_yellow'></div>
          {/* <img className="login-page-img" src="src/assets/arif-riyanto-UD9nADGj2mc-unsplash (1).jpg" alt="Une femme cherche un livre" /> */}
        <div className='bar desk_green'></div>
      </div>
      <div className="login-page-text">
        <h1>Connectez-vous</h1>
         <p>Tous les champs sont obligatoires</p>
        <form action="">
          <label>
            <span>Pseudo / email</span>
            <input name="email" type="email" required autoComplete="email"/>
          </label>            <label >
            <span>Mot de passe</span>
            <input name="password" type="password" required autoComplete="current-password"/>
          </label>
          <button type="submit" className="button">Valider</button>          </form>
      </div>
  
    </main>
  )
}