import { useState } from "react"
import "./styles/window.scss"
import logo from '../assets/logo.svg'
import { Link, useNavigate } from "react-router";
import axios from "axios";

type AuthResponse = {
  token: string
}

export default function Registration() {
  
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) || '/api'
  const setCookie = (name: string, value: string, days: number = 7) => {
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString()
    document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Expires=${expires}; Path=/; SameSite=Lax`
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    try {
      const res = await axios.post<AuthResponse>(`${BASE_URL}/auth/register`, { login, password })
      setCookie('jwt', res.data.token, 7)
      navigate('/chats')
    } catch (err: unknown) {
      setError('Registration failed')
    }
  }
  return (
    <div className="window">
      <img src={logo} alt="logo" className="logo" />
      <h1>Registration</h1>
      <form onSubmit={handleSubmit}>
          <input type="text" value={login} onChange={e => setLogin(e.target.value)} placeholder="Login" />
          <input type={showPassword ? "text" : "password"}  value={password}  onChange={e => setPassword(e.target.value)} placeholder="Password" />
        <div className="buttons">
          <button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide password" : "Show password"}</button>
          <button type="submit">Register</button>
        </div>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}