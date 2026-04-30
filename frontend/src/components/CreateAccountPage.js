import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth';

const CreateAccountPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [workspace, setWorkspace] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const data = await registerUser({ name, email, password });
      localStorage.setItem('propsense_token', data.token);
      localStorage.setItem('propsense_user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Unable to create account');
      console.error('Create account error:', err);
    }
  };

  return (
    <section className="auth-page alternate">
      <div className="auth-card wide">
        <span className="eyebrow">Build your workspace</span>
        <h1>Create a premium PropSense account</h1>
        <p>Set up your account with the details you need for smarter valuations.</p>
        <form onSubmit={handleSubmit}>
          <label>Full name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <label>Phone number</label>
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <label>Workspace name</label>
          <input type="text" value={workspace} onChange={(e) => setWorkspace(e.target.value)} />
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {error && <p className="form-error">{error}</p>}
          <button type="submit" className="button primary">Create Account</button>
        </form>
      </div>
    </section>
  );
};

export default CreateAccountPage;
