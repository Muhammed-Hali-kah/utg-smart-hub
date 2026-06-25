import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../Context/AuthContext';

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const { currentUser, logout } = useAuth();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/resources', label: 'Resources' },
    { to: '/groups', label: 'Study Groups' },
    { to: '/announcements', label: 'Announcements' },
    { to: '/about', label: 'About' },
    ...(currentUser ? [{ to: '/upload', label: 'Upload' }, { to: '/dashboard', label: 'Dashboard' }] : []),
    ...(currentUser?.role === 'admin' ? [{ to: '/admin', label: 'Admin' }] : []),
  ];

  return (
    <nav style={{background:'rgba(10,22,40,0.95)', borderBottom:'1px solid rgba(212,175,55,0.3)'}} className="sticky top-0 z-50 px-6 py-3">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span style={{color:'#D4AF37', fontSize:'1.5rem'}}>🎓</span>
          <span style={{color:'#D4AF37'}} className="font-bold text-lg">UTG Smart Hub</span>
        </Link>
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-6">
            {links.map(l => (
              <Link key={l.to} to={l.to}
                style={{color: pathname===l.to ? '#D4AF37' : '#cbd5e1', borderBottom: pathname===l.to ? '2px solid #D4AF37' : '2px solid transparent'}}
                className="text-sm font-medium pb-1 transition-all hover:text-yellow-400">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3 border-l border-slate-700 pl-6">
            {currentUser ? (
              <button onClick={() => { logout(); navigate('/'); }} className="btn-outline text-sm">Logout</button>
            ) : (
              <>
                <Link to="/login" className="btn-outline text-sm">Login</Link>
                <Link to="/signup" className="btn-gold text-sm">Sign Up</Link>
              </>
            )}
          </div>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden text-white text-2xl">☰</button>
      </div>
      {open && (
        <div className="md:hidden mt-2 flex flex-col gap-3 px-4 pb-4">
          {links.map(l => <Link key={l.to} to={l.to} onClick={() => setOpen(false)} style={{color:'#D4AF37'}} className="text-sm">{l.label}</Link>)}
          <div className="border-t border-slate-700 pt-3 flex flex-col gap-2">
            {currentUser
              ? <button onClick={() => { logout(); navigate('/'); setOpen(false); }} style={{color:'#f87171'}} className="text-sm text-left">Logout</button>
              : <>
                  <Link to="/login" onClick={() => setOpen(false)} style={{color:'#D4AF37'}} className="text-sm font-semibold">Login</Link>
                  <Link to="/signup" onClick={() => setOpen(false)} style={{color:'#D4AF37'}} className="text-sm font-semibold">Sign Up</Link>
                </>
            }
          </div>
        </div>
      )}
    </nav>
  );
}