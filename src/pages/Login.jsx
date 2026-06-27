import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  function handle(e) {
    e.preventDefault();
    const ok = login(email, password);
    if (ok) navigate('/dashboard');
    else setError('Invalid email or password.');
  }

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-2">Welcome <span style={{color:'#D4AF37'}}>Back</span></h1>
      <p className="text-slate-400 mb-6">Sign in to your UTG Smart Hub account</p>
      <div className="glass p-8 flex flex-col gap-5">
        {error && <p style={{color:'#f87171'}} className="text-sm">{error}</p>}
        <div>
          <label className="text-sm text-slate-400 mb-1 block">Email</label>
          <input type="email" required value={email} onChange={e => setEmail(e.target.value)}
            placeholder="student@utg.edu"
            className="w-full px-4 py-2 rounded-lg text-white outline-none"
            style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}} />
        </div>
        <div>
          <label className="text-sm text-slate-400 mb-1 block">Password</label>
          <input type="password" required value={password} onChange={e => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-4 py-2 rounded-lg text-white outline-none"
            style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}} />
        </div>
        <button onClick={handle} className="btn-gold text-base py-3">Sign In</button>
        <p className="text-slate-400 text-sm text-center">
          No account? <Link to="/signup" style={{color:'#D4AF37'}}>Sign up here</Link>
        </p>
        <p className="text-slate-500 text-xs text-center">Admin: admin@utg.edu / admin123</p>
      </div>
    </div>
  );
}