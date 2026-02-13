
import React from 'react';

interface InfoProps {
  onApply: () => void;
}

const Info: React.FC<InfoProps> = ({ onApply }) => {
  return (
    <div className="pt-40 pb-24 px-6 max-w-5xl mx-auto animate-fade-in">
      <div className="space-y-32">
        {/* About Section */}
        <section className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <div className="space-y-8">
            <h2 className="text-6xl font-normal text-stone-900 tracking-tight leading-none italic">Our Vision.</h2>
            <p className="text-lg text-stone-800 leading-relaxed font-light">
              TT is a YouTube collective dedicated to making fun, humorous Roblox content. 
              Our roleplays aren't super serious, we're all about comedy, good vibes, and entertaining our viewers.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-4">
              <div>
                <div className="text-stone-900 font-bold text-xs uppercase tracking-widest mb-2">Focus</div>
                <div className="text-sm text-stone-800">Comedy, banter, and creative storytelling.</div>
              </div>
              <div>
                <div className="text-stone-900 font-bold text-xs uppercase tracking-widest mb-2">Vibe</div>
                <div className="text-sm text-stone-800">High energy and a great sense of humor.</div>
              </div>
            </div>
          </div>
        </section>

        {/* Show Section */}
        <section className="space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-5xl font-normal italic tracking-tight text-stone-900">Current Casting</h2>
            <div className="h-px w-24 bg-stone-300 mx-auto"></div>
          </div>

          <div className="bg-white rounded-[3rem] border border-stone-200 p-2 creamy-shadow">
            <div className="flex flex-col lg:flex-row gap-12 p-8 lg:p-12">
              <div className="lg:w-1/2 rounded-[2rem] overflow-hidden border border-stone-50 aspect-[3/4] lg:aspect-auto">
                <img 
                  src="https://media.discordapp.net/attachments/876316510212206633/1471990293690712269/IMG_6597.png?ex=6990f14a&is=698f9fca&hm=2ff15743790d0be949ca55336811250b4c5955354316914851390a68ca4c5a85&=&format=webp&quality=lossless&width=683&height=959" 
                  alt="Judge Tammy" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:w-1/2 flex flex-col justify-center space-y-8">
                <div className="space-y-4">
                  <div className="text-[10px] font-bold text-stone-700 uppercase tracking-[0.3em]">Featured Project</div>
                  <h3 className="text-6xl font-normal text-stone-900 italic leading-none">Judge Tammy</h3>
                </div>
                
                <p className="text-stone-800 leading-relaxed font-light text-lg">
                  Join Judge Tammy in a chaotic and hilarious courtroom setting. We're looking for cast members who can improv, make us laugh, and bring unique personalities to the stand.
                </p>

                <div className="space-y-6">
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-widest">Open Roles</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Funny Witnesses', 'Guilty Defendants', 'Angry Plaintiffs', 'Chaotic Bailiff'].map(role => (
                      <span key={role} className="px-5 py-2 rounded-full border border-stone-200 text-[10px] font-bold uppercase tracking-widest text-stone-800">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <button 
                    onClick={onApply}
                    className="btn-primary px-10 py-4 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] w-full lg:w-auto"
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Info;
