
import React from 'react';
import { Page, AuditionSubmission } from '../types';

interface ResultsProps {
  data: AuditionSubmission;
  onReset: () => void;
}

const Results: React.FC<ResultsProps> = ({ data, onReset }) => {
  return (
    <div className="pt-40 pb-24 px-6 max-w-2xl mx-auto animate-fade-in flex flex-col items-center">
      <div className="text-center mb-16 space-y-6">
        <div className="w-24 h-24 bg-white border border-stone-100 rounded-full flex items-center justify-center mx-auto creamy-shadow">
          <i className="fa-solid fa-paper-plane text-3xl text-stone-900"></i>
        </div>
        <div className="space-y-2">
          <h2 className="text-7xl font-normal italic tracking-tight text-stone-900 leading-none">Received.</h2>
          <p className="text-stone-400 text-[10px] font-bold uppercase tracking-[0.4em]">Submission ID: TT-{data.id.toUpperCase()}</p>
        </div>
        <p className="text-xl text-stone-500 font-light max-w-md mx-auto leading-relaxed">
          Thank you, <span className="text-stone-900 font-semibold">{data.name}</span>. Your audition is now in the owner's queue for review.
        </p>
      </div>

      <div className="bg-white w-full p-12 rounded-[4rem] space-y-10 border border-stone-100 creamy-shadow">
        <div className="space-y-6">
          <div className="flex items-center gap-4 text-stone-900">
            <div className="w-2 h-2 rounded-full bg-stone-900 animate-pulse"></div>
            <h3 className="text-xs font-bold uppercase tracking-widest">Next Steps</h3>
          </div>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
               <div className="w-10 h-10 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center flex-shrink-0 text-stone-900">
                  <i className="fa-solid fa-user-check text-sm"></i>
               </div>
               <p className="text-sm text-stone-500 leading-relaxed font-light">
                The owner will review your personality and motivation.
               </p>
            </div>
            
            <div className="flex gap-6 items-start">
               <div className="w-10 h-10 rounded-2xl bg-stone-50 border border-stone-100 flex items-center justify-center flex-shrink-0 text-stone-900">
                  <i className="fa-brands fa-discord text-sm"></i>
               </div>
               <p className="text-sm text-stone-500 leading-relaxed font-light">
                If selected, you'll receive a message on Discord (<span className="text-stone-900 font-medium">{data.handle}</span>) to schedule a callback.
               </p>
            </div>
          </div>
        </div>

        <div className="pt-4">
           <button 
            onClick={onReset}
            className="w-full py-5 px-8 btn-primary rounded-full font-bold uppercase text-[10px] tracking-[0.3em] shadow-xl shadow-stone-900/10"
           >
             Finish Audition
           </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
