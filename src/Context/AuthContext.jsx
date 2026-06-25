import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null); // null = logged out

  function signup(name, studentId, email, password) {
    // In a real app this hits an API. For now, store in state.
    setCurrentUser({ name, studentId, email, role: 'student' });
  }

  function login(email, password) {
    // Hardcode an admin account for the project demo
    if (email === 'admin@utg.edu' && password === 'admin123') {
      setCurrentUser({ name: 'Admin', email, role: 'admin' });
      return true;
    }
    // Simulate student login (in reality you'd check a backend)
    if (email && password) {
      setCurrentUser({ name: email.split('@')[0], email, role: 'student' });
      return true;
    }
    return false;
  }

  function logout() { setCurrentUser(null); }

  return (
    <AuthContext.Provider value={{ currentUser, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);