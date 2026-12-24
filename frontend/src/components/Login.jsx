import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../services/api';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('/login', { username, password });
      if (res.data.role === 'prof') navigate('/prof');
      else if (res.data.role === 'etud') navigate('/etud');
    } catch {
      alert("Identifiants incorrects !");
    }
  };

  return (
    <div className="login-container">
      <h2>Connexion à Univer</h2>
      <input placeholder="Nom d'utilisateur" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Se connecter</button>
    </div>
  );
}
