import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const data = await loginUser({ email, password });
      localStorage.setItem('propsense_token', data.token);
      localStorage.setItem('propsense_user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login');
    }
  };

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">Welcome back</span>
        <h1>Login to PropSense</h1>
        <p>Sign in to access your dashboard and start predicting property prices.</p>
        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="button primary">Login</button>
        </form>
        <p className="auth-footer">
          Don't have an account? <button type="button" className="auth-link" onClick={() => navigate('/signup')}>Sign Up</button>
        </p>
      </div>
    </section>
  );
};

export default LoginPage;
