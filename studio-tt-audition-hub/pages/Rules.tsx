
import React from 'react';

const Rules: React.FC = () => {
  const rules = [
    { title: "Age Requirement", content: "All members must be 13 years of age or older to participate in our productions." },
    { title: "Discord Account", content: "You must have a valid Discord account for all communication, scheduling, and community interaction." },
    { title: "Respect & Kindness", content: "Be respectful and kind to others. Treat everyone with the same level of dignity you expect for yourself. We're here to have fun and make people laugh, so keep the energy positive and the banter friendly. Any form of harassment or toxicity is grounds for removal." },
    { title: "Voice Communication", content: "You must be able to join Voice Chat (VC). Our process relies heavily on real-time coordination and humorous interaction." }
  ];

  return (
    <div className="pt-40 pb-24 px-6 max-w-5xl mx-auto animate-fade-in">
      <div className="mb-20 text-center space-y-4">
        <h1 className="text-7xl font-normal italic tracking-tight text-stone-900 leading-none">The TT Code.</h1>
        <p className="text-stone-800 text-sm font-medium uppercase tracking-[0.3em]">Guidelines for our Production Collective</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {rules.map((rule, idx) => (
          <div key={idx} className="bg-white p-10 rounded-[3rem] border border-stone-200 creamy-shadow space-y-6 hover:translate-y-[-4px] transition-all">
            <div className="flex items-center gap-5">
              <span className="text-[11px] font-bold w-10 h-10 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-stone-900 italic">0{idx + 1}</span>
              <h3 className="text-3xl font-normal italic text-stone-900">{rule.title}</h3>
            </div>
            <p className="text-stone-800 text-sm leading-relaxed font-light">
              {rule.content}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 p-12 bg-stone-50 rounded-[4rem] border border-stone-100 flex flex-col md:flex-row items-center gap-10 text-center md:text-left">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center flex-shrink-0 text-rose-500 creamy-shadow">
           <i className="fa-solid fa-shield-halved text-2xl"></i>
        </div>
        <div className="space-y-2">
          <h4 className="text-xl font-normal italic text-stone-900">Humor & Fun First</h4>
          <p className="text-sm text-stone-800 leading-relaxed font-medium">
            While we follow these rules, the most important thing is having a sense of humor. Don't take it too seriously, we're here to make great content and laugh together.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Rules;
