
import React, { useState } from 'react';
import { AuditionSubmission, Page, User } from '../types';

interface AuditionFormProps {
  user: User | null;
  onComplete: (data: AuditionSubmission) => void;
  onLogin: () => void;
}

const AuditionForm: React.FC<AuditionFormProps> = ({ user, onComplete, onLogin }) => {
  const [step, setStep] = useState(0); // 0 is rules step
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    handle: '',
    reason: '',
    personality: '',
    characterImage: undefined as string | undefined,
  });

  const rules = [
    { title: "Age Requirement", content: "Must be 13+." },
    { title: "Platform", content: "Must have Discord." },
    { title: "Treatment", content: "Be respectful and kind to others. Treat everyone with dignity. We're here to have fun and make people laugh!" },
    { title: "Voice", content: "Must be able to join VC." }
  ];

  const resizeImage = (base64Str: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const resized = await resizeImage(reader.result as string);
        setFormData(prev => ({ ...prev, characterImage: resized }));
      };
      reader.readAsDataURL(file);
    }
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    if (!user) {
      onLogin();
      return;
    }

    setLoading(true);
    setError(null);
    await new Promise(r => setTimeout(r, 1000));

    const submission: AuditionSubmission = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      applicantEmail: user.email,
      applicantUsername: user.username,
      ...formData
    };

    try {
      const existing = JSON.parse(localStorage.getItem('tt_auditions') || '[]');
      const updated = [submission, ...existing].slice(0, 20);
      localStorage.setItem('tt_auditions', JSON.stringify(updated));
      setLoading(false);
      onComplete(submission);
    } catch (e) {
      console.error(e);
      setLoading(false);
      setError("The database is full. Please contact an admin to clear old auditions.");
    }
  };

  if (!user) return null;

  return (
    <div className="pt-40 pb-24 px-6 max-w-3xl mx-auto animate-fade-in">
      <div className="mb-16 text-center space-y-4">
        <h1 className="text-6xl font-normal italic tracking-tight text-stone-900">TT Casting</h1>
        <div className="flex items-center justify-center gap-2">
          {[0, 1, 2, 3].map(s => (
            <div key={s} className={`h-1 w-8 rounded-full transition-all duration-500 ${step >= s ? 'bg-stone-900' : 'bg-stone-200'}`} />
          ))}
        </div>
      </div>

      <div className="bg-white p-12 rounded-[3rem] border border-stone-100 creamy-shadow space-y-12">
        {error && (
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl text-rose-500 text-[10px] font-bold uppercase tracking-widest text-center">
            {error}
          </div>
        )}

        {step === 0 && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-normal italic text-stone-900">Before we start...</h3>
              <p className="text-stone-700 text-sm">Please review and acknowledge our production rules.</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {rules.map((rule, idx) => (
                <div key={idx} className="bg-stone-50 p-6 rounded-2xl border border-stone-100 space-y-2">
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Rule 0{idx + 1}: {rule.title}</div>
                  <div className="text-sm text-stone-800 font-medium">{rule.content}</div>
                </div>
              ))}
            </div>
            <div className="pt-4">
              <button 
                onClick={nextStep}
                className="w-full py-5 px-6 btn-primary rounded-full font-bold uppercase text-[10px] tracking-[0.2em]"
              >
                I understand and agree
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-8 animate-fade-in">
            <h3 className="text-3xl font-normal italic text-stone-900">Personal Details</h3>
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-stone-700 uppercase tracking-widest ml-1">Character Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:border-stone-400 outline-none transition-all text-stone-900 placeholder:text-stone-300"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-stone-700 uppercase tracking-widest ml-1">Discord Username</label>
                <input 
                  type="text" 
                  placeholder="username"
                  value={formData.handle}
                  onChange={e => setFormData({...formData, handle: e.target.value})}
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:border-stone-400 outline-none transition-all text-stone-900 placeholder:text-stone-300"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-fade-in">
            <h3 className="text-3xl font-normal italic text-stone-900">Audition Context</h3>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-stone-700 uppercase tracking-widest ml-1">Why do you want to join?</label>
                <textarea 
                  rows={4}
                  value={formData.reason}
                  onChange={e => setFormData({...formData, reason: e.target.value})}
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:border-stone-400 outline-none transition-all resize-none text-stone-900"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-stone-700 uppercase tracking-widest ml-1">Tell us about your personality</label>
                <textarea 
                  rows={5}
                  value={formData.personality}
                  onChange={e => setFormData({...formData, personality: e.target.value})}
                  className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:border-stone-400 outline-none transition-all resize-none text-stone-900"
                />
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-fade-in">
            <h3 className="text-3xl font-normal italic text-stone-900">Media Upload</h3>
            <div className="space-y-4 text-center">
              <div className="relative group border-2 border-dashed border-stone-100 rounded-[2rem] p-16 hover:bg-stone-50 transition-colors cursor-pointer">
                <input 
                  type="file" 
                  onChange={handleImageChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                {formData.characterImage ? (
                  <img src={formData.characterImage} className="w-48 h-48 mx-auto rounded-3xl object-cover shadow-lg" />
                ) : (
                  <div className="text-stone-400 space-y-2">
                    <i className="fa-solid fa-image text-3xl mb-2"></i>
                    <div className="text-[10px] font-bold uppercase tracking-widest">Photo of your character (Roblox)</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {step > 0 && (
          <div className="flex gap-4 pt-4">
            <button 
              onClick={prevStep}
              className="flex-1 py-4 px-6 bg-stone-50 rounded-full font-bold text-stone-700 hover:text-stone-900 transition-all uppercase text-[10px] tracking-[0.2em]"
            >
              Back
            </button>
            <button 
              onClick={step < 3 ? nextStep : handleSubmit}
              disabled={loading}
              className="flex-[2] py-4 px-6 btn-primary rounded-full font-bold uppercase text-[10px] tracking-[0.2em]"
            >
              {loading ? 'Submitting...' : step < 3 ? 'Next Step' : 'Submit Audition'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuditionForm;
