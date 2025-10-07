import "./styles/window.scss"
import logo from '../assets/logo.svg'
import { useState } from "react"
import { Link, useNavigate } from "react-router";
import axios from "axios";

type AuthResponse = {
  token: string
}

export default function Authorization() {

  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const BASE_URL = '/api'
  const setCookie = (name: string, value: string, days: number = 7) => {
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString()
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Expires=${expires}; Path=/; SameSite=Lax`
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    try {
      const res = await axios.post<AuthResponse>(`${BASE_URL}/auth/login`, { login, password })
      setCookie('jwt', res.data.token, 7)
      navigate('/chats')
    } catch (err: unknown) {
      setError('Login failed')
    }
  }
  return (
    <div className="window">
        <img src={logo} alt="logo" className="logo" />
        <h1>Authorize</h1>
        <form onSubmit={e => handleSubmit(e)}>
            <input 
              type="text" 
              value={login} 
              onChange={e => setLogin(e.target.value)} 
              placeholder="Login" />
            <input 
              type="password" 
              value={password}  
              onChange={e => setPassword(e.target.value)} 
              placeholder="Password" />
            <button type="submit">Authorize</button>
        </form>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <p>Don't have an account? <Link to="/registration">Register</Link></p>
    </div>
  )
}