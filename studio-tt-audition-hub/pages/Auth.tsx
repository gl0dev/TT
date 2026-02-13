
import React, { useState } from 'react';
import { User } from '../types';

interface AuthProps {
  onAuthComplete: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthComplete }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const getUsers = (): User[] => {
    return JSON.parse(localStorage.getItem('tt_users') || '[]');
  };

  const saveUser = (user: User) => {
    const users = getUsers();
    localStorage.setItem('tt_users', JSON.stringify([...users, user]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Email validation
    if (!formData.email.toLowerCase().endsWith('@gmail.com')) {
      setError('You must use a valid @gmail.com address.');
      return;
    }

    const users = getUsers();

    if (isLogin) {
      const user = users.find(u => u.email.toLowerCase() === formData.email.toLowerCase() && u.password === formData.password);
      if (user) {
        onAuthComplete(user);
      } else {
        setError('Invalid email or password.');
      }
    } else {
      if (!formData.username || !formData.email || !formData.password) {
        setError('All fields are required.');
        return;
      }
      if (users.some(u => u.email.toLowerCase() === formData.email.toLowerCase())) {
        setError('Email already in use.');
        return;
      }
      if (users.some(u => u.username === formData.username)) {
        setError('Username already taken.');
        return;
      }

      const newUser: User = {
        username: formData.username,
        email: formData.email,
        password: formData.password,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.username}`
      };
      saveUser(newUser);
      onAuthComplete(newUser);
    }
  };

  return (
    <div className="pt-40 pb-24 px-6 max-w-md mx-auto animate-fade-in">
      <div className="bg-white p-12 rounded-[3rem] border border-stone-100 creamy-shadow space-y-10">
        <div className="text-center space-y-3">
          <h2 className="text-5xl font-normal italic text-stone-900 tracking-tight">
            {isLogin ? 'Welcome.' : 'Join Us.'}
          </h2>
          <p className="text-stone-700 text-xs font-medium uppercase tracking-widest">
            {isLogin ? 'Access your TT account' : 'Create your talent profile'}
          </p>
        </div>

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-500 text-[10px] font-bold uppercase tracking-widest text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-stone-700 uppercase tracking-widest ml-1">Username</label>
              <input 
                type="text"
                required
                value={formData.username}
                onChange={e => setFormData({...formData, username: e.target.value})}
                className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 text-stone-900 outline-none focus:border-stone-400 transition-all"
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-stone-700 uppercase tracking-widest ml-1">Gmail Address (@gmail.com only)</label>
            <input 
              type="email"
              required
              placeholder="yourname@gmail.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
              className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 text-stone-900 outline-none focus:border-stone-400 transition-all placeholder:text-stone-300"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-stone-700 uppercase tracking-widest ml-1">Password</label>
            <input 
              type="password"
              required
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
              className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 text-stone-900 outline-none focus:border-stone-400 transition-all"
            />
          </div>

          <button 
            type="submit"
            className="w-full btn-primary py-5 rounded-full font-bold text-[11px] uppercase tracking-[0.25em] mt-4"
          >
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="text-center pt-4 border-t border-stone-50">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-[10px] font-bold text-stone-700 hover:text-stone-900 transition-colors uppercase tracking-[0.1em]"
          >
            {isLogin ? "Need an account?" : "Already a member?"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
