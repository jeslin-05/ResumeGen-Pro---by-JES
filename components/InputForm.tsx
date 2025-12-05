import React, { useState } from 'react';
import { FileText, Briefcase, Sparkles, Upload } from 'lucide-react';

interface InputFormProps {
  onAnalyze: (resume: string, jd: string) => void;
  isAnalyzing: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({ onAnalyze, isAnalyzing }) => {
  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');

  const handleResumeUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result;
        if (typeof text === 'string') {
          setResumeText(text);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleJdUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result;
        if (typeof text === 'string') {
          setJdText(text);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (resumeText.trim() && jdText.trim()) {
      onAnalyze(resumeText, jdText);
    }
  };

  // Preset example for quick testing
  const loadExample = () => {
    setJdText(`Senior Frontend Engineer

We are looking for a Senior React Developer to join our team.
Requirements:
- 5+ years of experience with React, TypeScript, and Tailwind CSS.
- Deep understanding of State Management (Redux, Zustand).
- Experience with Next.js and SSR.
- Ability to write clean, maintainable code.
- Experience with CI/CD pipelines and testing (Jest, Cypress).
- Strong communication skills.`);
    
    setResumeText(`John Doe
Frontend Developer

Summary:
Web developer with experience in building websites using React and JavaScript.

Experience:
Frontend Dev at Tech Co (2020-Present)
- Built web pages.
- Used React and CSS.
- Fixed bugs.

Education:
BS Computer Science`);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-slate-800 mb-3 tracking-tight">
          ResumeGen <span className="text-indigo-600">Pro</span>
        </h1>
        <p className="text-slate-500 max-w-2xl mx-auto text-lg">
          Optimize your resume for ATS algorithms and recruiters. 
          Upload your details below to get an instant AI-powered analysis and rewrite.
        </p>
        <button 
          onClick={loadExample}
          className="mt-4 text-sm text-indigo-500 hover:text-indigo-700 underline cursor-pointer"
        >
          Load Example Data
        </button>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Job Description Column */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-indigo-50 rounded-xl">
              <Briefcase className="w-6 h-6 text-indigo-600" />
            </div>
            <h2 className="text-xl font-semibold text-slate-800">Job Description</h2>
          </div>
          
          <div className="relative flex-grow">
            <textarea
              className="w-full h-64 md:h-96 p-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none text-slate-700 bg-slate-50"
              placeholder="Paste the Job Description (JD) here..."
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              required
            />
            <div className="absolute bottom-4 right-4">
               <label className="cursor-pointer bg-white px-3 py-1.5 rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50 flex items-center gap-2 text-sm text-slate-600 transition-colors">
                <Upload className="w-4 h-4" />
                <span>Load TXT</span>
                <input type="file" accept=".txt,.md" className="hidden" onChange={handleJdUpload} />
              </label>
            </div>
          </div>
        </div>

        {/* Resume Column */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col h-full">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-emerald-50 rounded-xl">
              <FileText className="w-6 h-6 text-emerald-600" />
            </div>
            <h2 className="text-xl font-semibold text-slate-800">Your Resume</h2>
          </div>
          
          <div className="relative flex-grow">
            <textarea
              className="w-full h-64 md:h-96 p-4 rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all resize-none text-slate-700 bg-slate-50"
              placeholder="Paste your existing resume text here..."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              required
            />
            <div className="absolute bottom-4 right-4">
              <label className="cursor-pointer bg-white px-3 py-1.5 rounded-lg shadow-sm border border-slate-200 hover:bg-slate-50 flex items-center gap-2 text-sm text-slate-600 transition-colors">
                <Upload className="w-4 h-4" />
                <span>Load TXT</span>
                <input type="file" accept=".txt,.md" className="hidden" onChange={handleResumeUpload} />
              </label>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-center mt-4">
          <button
            type="submit"
            disabled={isAnalyzing || !resumeText || !jdText}
            className={`
              group relative flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg text-white shadow-xl shadow-indigo-200 transition-all transform hover:-translate-y-1 active:scale-95
              ${isAnalyzing || !resumeText || !jdText 
                ? 'bg-slate-400 cursor-not-allowed shadow-none' 
                : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500'
              }
            `}
          >
            {isAnalyzing ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 group-hover:animate-pulse" />
                Scan & Optimize Resume
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};