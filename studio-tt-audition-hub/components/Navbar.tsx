
import React from 'react';
import { Page, User } from '../types';

interface NavbarProps {
  currentPage: Page;
  setPage: (page: Page) => void;
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setPage, user, onLogin, onLogout }) => {
  const isOwner = user?.email === 'alammajt@gmail.com';

  const links = [
    { id: Page.Home, label: 'Home', icon: 'fa-house' },
    { id: Page.Audition, label: 'Audition', icon: 'fa-user-pen' },
    { id: Page.Info, label: 'Info', icon: 'fa-circle-info' },
    { id: Page.Rules, label: 'Rules', icon: 'fa-book-open' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-stone-100 px-6 sm:px-12 py-5 flex items-center justify-between creamy-shadow">
      <div 
        className="flex items-center gap-3 cursor-pointer group"
        onClick={() => setPage(Page.Home)}
      >
        <div className="brand-font text-2xl font-medium tracking-tight text-stone-900 uppercase">
          TT <span className="text-stone-400 font-light">Auditions</span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-6">
        <div className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => setPage(link.id)}
              className={`px-4 py-2 rounded-full transition-all duration-300 text-[11px] font-semibold uppercase tracking-[0.15em] ${
                currentPage === link.id 
                  ? 'bg-stone-900 text-white' 
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {isOwner && (
          <button
            onClick={() => setPage(Page.Dashboard)}
            className={`px-4 py-2 rounded-full transition-all duration-300 text-[11px] font-semibold uppercase tracking-[0.15em] border ${
              currentPage === Page.Dashboard 
                ? 'bg-stone-900 text-white border-stone-900' 
                : 'text-stone-900 border-stone-200 hover:border-stone-900'
            }`}
          >
            Owner
          </button>
        )}

        <div className="h-4 w-px bg-stone-200 mx-2 hidden sm:block"></div>

        {user ? (
          <div className="flex items-center gap-4">
            <div className="hidden lg:block text-right">
              <div className="text-[10px] font-bold text-stone-900 uppercase tracking-wider">{user.username}</div>
            </div>
            <img src={user.avatar} alt={user.username} className="w-8 h-8 rounded-full border border-stone-100 bg-stone-100" />
            <button 
              onClick={onLogout}
              className="text-stone-400 hover:text-rose-500 text-sm transition-colors p-1"
            >
              <i className="fa-solid fa-arrow-right-from-bracket"></i>
            </button>
          </div>
        ) : (
          <button 
            onClick={onLogin}
            className="btn-primary px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em]"
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
