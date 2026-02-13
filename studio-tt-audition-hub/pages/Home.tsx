
import React from 'react';
import { Page } from '../types';

interface HomeProps {
  onStartAudition: () => void;
  onBrowseInfo: () => void;
}

const Home: React.FC<HomeProps> = ({ onStartAudition, onBrowseInfo }) => {
  return (
    <div className="pt-40 pb-24 px-6 max-w-7xl mx-auto animate-fade-in">
      <div className="flex flex-col items-center text-center space-y-10 max-w-4xl mx-auto">
        <div className="space-y-6">
          <h1 className="text-7xl md:text-9xl font-normal leading-[0.9] tracking-tighter text-stone-900 italic">
            TT Auditions
          </h1>
          <p className="text-xl md:text-2xl text-stone-800 font-light max-w-2xl mx-auto leading-relaxed">
            Ready to bring some laughs to Roblox? Apply to join our channel and start your journey in our humorous productions.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 pt-6 w-full sm:w-auto">
          <button 
            onClick={onStartAudition}
            className="btn-primary px-12 py-5 rounded-full font-bold text-sm uppercase tracking-[0.25em] shadow-xl shadow-stone-900/10"
          >
            Apply to Join
          </button>
          <button 
            onClick={onBrowseInfo}
            className="bg-white border border-stone-200 hover:border-stone-900 px-12 py-5 rounded-full font-bold text-sm uppercase tracking-[0.25em] transition-all text-stone-900"
          >
            Browse Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;