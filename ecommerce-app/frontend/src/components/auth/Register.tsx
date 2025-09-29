import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../../api/api';
import { AuthContext } from '../../context/AuthContext';
import './AuthForm.css';
import { FaEye, FaEyeSlash } from 'react-icons/fa'; 

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'customer' | 'admin'>('customer');
  const [message, setMessage] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { loginUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(email, password, role);
      setMessage('Registration successful! You can now log in.');
      setShowLogin(true);
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await login(email, password);
      const payload = JSON.parse(atob(data.access_token.split('.')[1]));
      loginUser(data.access_token, payload.role);
      navigate(payload.role === 'admin' ? '/admin' : '/customer');
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className='auth-form-container'>
      {!showLogin ? (
        <form onSubmit={handleRegister}>
          <h2>Register</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <div className="password-input">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
              style={{ cursor: "pointer" }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <select value={role} onChange={e => setRole(e.target.value as 'admin' | 'customer')}>
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
          <button type="submit">Register</button>
          <p>{message}</p>
          <p>
            Already have an account?{' '}
            <button type="button" onClick={() => setShowLogin(true)}>
              Login here
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleLogin}>
          <h2>Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <div className="password-input">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
              style={{ cursor: "pointer" }}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button type="submit">Login</button>
          <p>{message}</p>
          <p>
            Don't have an account?{' '}
            <button type="button" onClick={() => setShowLogin(false)}>
              Register here
            </button>
          </p>
        </form>
      )}
    </div>
  );
}
