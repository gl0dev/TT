
import React, { useState, useEffect } from 'react';
import { AuditionSubmission } from '../types';

const AdminDashboard: React.FC = () => {
  const [submissions, setSubmissions] = useState<AuditionSubmission[]>([]);
  const [selected, setSelected] = useState<AuditionSubmission | null>(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('tt_auditions') || '[]');
    setSubmissions(data);
  }, []);

  const handleReject = (id: string) => {
    // Simplified logic: just make it go away immediately
    const updated = submissions.filter(sub => sub.id !== id);
    localStorage.setItem('tt_auditions', JSON.stringify(updated));
    setSubmissions(updated);
    if (selected?.id === id) {
      setSelected(null);
    }
  };

  return (
    <div className="pt-40 pb-24 px-6 max-w-7xl mx-auto animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
        <div className="space-y-2">
          <h1 className="text-6xl font-normal italic tracking-tight text-stone-900 leading-none">Owner Dashboard</h1>
          <p className="text-stone-800 text-sm font-medium uppercase tracking-widest">Managing TT Auditions Talent Pool</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-8 py-4 rounded-full border border-stone-200 flex items-center gap-4 creamy-shadow">
            <span className="text-[10px] font-bold text-stone-700 uppercase tracking-widest">Queue</span>
            <span className="text-2xl font-normal italic text-stone-900">{submissions.length}</span>
          </div>
        </div>
      </div>

      {submissions.length === 0 ? (
        <div className="bg-white p-24 rounded-[4rem] text-center space-y-6 border border-dashed border-stone-200 creamy-shadow">
          <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto text-stone-300">
            <i className="fa-solid fa-inbox text-3xl"></i>
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-normal italic text-stone-900">Queue is empty</h3>
            <p className="text-stone-700 font-medium">No new talent has applied yet.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4 max-h-[70vh] overflow-y-auto pr-4 custom-scrollbar">
            {submissions.map((sub) => (
              <div 
                key={sub.id}
                onClick={() => setSelected(sub)}
                className={`bg-white p-6 rounded-3xl cursor-pointer transition-all border group relative ${selected?.id === sub.id ? 'border-stone-900 creamy-shadow' : 'border-stone-100 hover:border-stone-300'}`}
              >
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden bg-stone-50 flex-shrink-0 border border-stone-100">
                    {sub.characterImage ? (
                      <img src={sub.characterImage} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-300">
                        <i className="fa-solid fa-user"></i>
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-stone-900 truncate group-hover:italic transition-all">{sub.name}</h4>
                    <p className="text-[10px] text-stone-700 truncate uppercase tracking-widest font-bold">{sub.applicantUsername}</p>
                  </div>
                  <div className="text-[9px] text-stone-600 font-bold uppercase tracking-tighter">
                    {new Date(sub.timestamp).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-8">
            {selected ? (
              <div className="bg-white p-12 rounded-[4rem] border border-stone-100 creamy-shadow space-y-12 animate-fade-in">
                <div className="flex flex-col md:flex-row gap-10 items-start">
                  <div className="w-56 h-56 rounded-[3rem] overflow-hidden border border-stone-100 shadow-xl flex-shrink-0 bg-stone-50">
                    {selected.characterImage ? (
                      <img src={selected.characterImage} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-stone-300 text-5xl">
                        <i className="fa-solid fa-image"></i>
                      </div>
                    )}
                  </div>
                  <div className="space-y-6 flex-1 pt-4">
                    <div className="space-y-2">
                      <h2 className="text-6xl font-normal italic tracking-tight text-stone-900 leading-none">{selected.name}</h2>
                      <div className="flex flex-wrap items-center gap-4 text-stone-800 text-[10px] font-bold uppercase tracking-[0.2em] pt-2">
                        <span className="flex items-center gap-2"><i className="fa-brands fa-discord"></i> {selected.handle}</span>
                        <span className="w-1 h-1 bg-stone-200 rounded-full"></span>
                        <span>{selected.applicantEmail}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className="px-4 py-1.5 bg-stone-900 text-white text-[9px] font-bold uppercase tracking-widest rounded-full">Pending Review</span>
                      <span className="px-4 py-1.5 bg-stone-50 text-stone-800 text-[9px] font-bold uppercase tracking-widest rounded-full border border-stone-100">ID: {selected.id}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-stone-100">
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-bold text-stone-700 uppercase tracking-[0.3em] ml-2">Why Join</h5>
                    <div className="text-stone-900 text-sm leading-relaxed font-light italic">
                      "{selected.reason}"
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h5 className="text-[10px] font-bold text-stone-700 uppercase tracking-[0.3em] ml-2">Personality</h5>
                    <p className="text-stone-900 text-sm leading-relaxed font-light whitespace-pre-line">
                      {selected.personality}
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <button 
                    onClick={() => handleReject(selected.id)}
                    className="w-full py-5 px-8 bg-white border border-rose-200 text-rose-600 rounded-full font-bold text-[10px] uppercase tracking-[0.3em] hover:bg-rose-600 hover:text-white transition-all shadow-sm"
                  >
                    Reject Applicant
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-stone-50 h-[500px] rounded-[4rem] flex flex-col items-center justify-center text-center p-12 border border-stone-200 border-dashed">
                <i className="fa-solid fa-arrow-left text-3xl text-stone-300 mb-6"></i>
                <h3 className="text-xl font-normal italic text-stone-700">Select an applicant from the queue</h3>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;