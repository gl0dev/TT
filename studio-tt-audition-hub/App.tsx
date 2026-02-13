
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AuditionForm from './pages/AuditionForm';
import Info from './pages/Info';
import Rules from './pages/Rules';
import Results from './pages/Results';
import AdminDashboard from './pages/AdminDashboard';
import Auth from './pages/Auth';
import { Page, User, AuditionSubmission } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [user, setUser] = useState<User | null>(null);
  const [auditionResult, setAuditionResult] = useState<AuditionSubmission | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('tt_session');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleAuthComplete = (userData: User) => {
    setUser(userData);
    localStorage.setItem('tt_session', JSON.stringify(userData));
    setCurrentPage(Page.Home);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('tt_session');
    setCurrentPage(Page.Home);
  };

  const handleAuditionComplete = (data: AuditionSubmission) => {
    setAuditionResult(data);
    setCurrentPage(Page.Results);
  };

  const navigateToAudition = () => {
    setCurrentPage(user ? Page.Audition : Page.Auth);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return (
          <Home 
            onStartAudition={navigateToAudition} 
            onBrowseInfo={() => setCurrentPage(Page.Info)}
          />
        );
      case Page.Auth:
        return <Auth onAuthComplete={handleAuthComplete} />;
      case Page.Audition:
        return user ? (
          <AuditionForm 
            user={user} 
            onComplete={handleAuditionComplete} 
            onLogin={() => setCurrentPage(Page.Auth)} 
          />
        ) : <Auth onAuthComplete={handleAuthComplete} />;
      case Page.Info:
        return <Info onApply={navigateToAudition} />;
      case Page.Rules:
        return <Rules />;
      case Page.Results:
        return auditionResult ? (
          <Results data={auditionResult} onReset={() => setCurrentPage(Page.Home)} />
        ) : (
          <Home onStartAudition={navigateToAudition} onBrowseInfo={() => setCurrentPage(Page.Info)} />
        );
      case Page.Dashboard:
        return user?.email === 'alammajt@gmail.com' ? <AdminDashboard /> : <Home onStartAudition={navigateToAudition} onBrowseInfo={() => setCurrentPage(Page.Info)} />;
      default:
        return <Home onStartAudition={navigateToAudition} onBrowseInfo={() => setCurrentPage(Page.Info)} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1C1917] flex flex-col">
      <Navbar 
        currentPage={currentPage} 
        setPage={setCurrentPage} 
        user={user}
        onLogin={() => setCurrentPage(Page.Auth)}
        onLogout={handleLogout}
      />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <footer className="py-16 px-6 border-t border-stone-200 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="space-y-3 text-center md:text-left">
            <div className="brand-font text-3xl font-medium">TT Auditions</div>
            <p className="text-sm text-stone-500 max-w-xs">A platform for discovering and managing talent within our Roblox YouTube network.</p>
          </div>
          <div className="flex gap-8">
            <a href="https://discord.gg/bnczZyuy" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-stone-900 transition-colors"><i className="fa-brands fa-discord text-xl"></i></a>
            <a href="https://www.youtube.com/@tammytubular" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-stone-900 transition-colors"><i className="fa-brands fa-youtube text-xl"></i></a>
          </div>
          <div className="text-[10px] text-stone-300 font-medium tracking-[0.2em] uppercase">
            © 2026 TT Hub • All Rights Reserved
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
