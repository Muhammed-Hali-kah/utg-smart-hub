import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';

export default function Signup() {
  const [form, setForm] = useState({ name:'', studentId:'', email:'', password:'' });
  const [error, setError] = useState('');
  const { signup } = useAuth();
  const navigate = useNavigate();

  function handle(e) {
    e.preventDefault();
    if (!form.name || !form.studentId || !form.email || !form.password) {
      setError('All fields are required.'); return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.'); return;
    }
    signup(form.name, form.studentId, form.email, form.password);
    navigate('/dashboard');
  }

  const fields = [
    { key:'name', label:'Full Name', placeholder:'e.g. Fatou Jallow', type:'text' },
    { key:'studentId', label:'Student ID', placeholder:'e.g. UTG2021CS001', type:'text' },
    { key:'email', label:'Email', placeholder:'student@utg.edu', type:'email' },
    { key:'password', label:'Password', placeholder:'Min. 6 characters', type:'password' },
  ];

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-2">Create <span style={{color:'#D4AF37'}}>Account</span></h1>
      <p className="text-slate-400 mb-6">Join UTG Smart Hub today</p>
      <div className="glass p-8 flex flex-col gap-5">
        {error && <p style={{color:'#f87171'}} className="text-sm">{error}</p>}
        {fields.map(f => (
          <div key={f.key}>
            <label className="text-sm text-slate-400 mb-1 block">{f.label}</label>
            <input required type={f.type} value={form[f.key]}
              onChange={e => setForm({...form, [f.key]: e.target.value})}
              placeholder={f.placeholder}
              className="w-full px-4 py-2 rounded-lg text-white outline-none"
              style={{background:'rgba(255,255,255,0.08)', border:'1px solid rgba(212,175,55,0.3)'}} />
          </div>
        ))}
        <button onClick={handle} className="btn-gold text-base py-3">Create Account</button>
        <p className="text-slate-400 text-sm text-center">
          Already have an account? <Link to="/login" style={{color:'#D4AF37'}}>Sign in</Link>
        </p>
      </div>
    </div>
  );
}