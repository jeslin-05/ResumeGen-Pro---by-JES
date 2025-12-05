import React, { useState } from 'react';
import { InputForm } from './components/InputForm';
import { ResultsDashboard } from './components/ResultsDashboard';
import { analyzeResumeWithGemini } from './services/geminiService';
import { AppStep, AtsAnalysisResult } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.INPUT);
  const [result, setResult] = useState<AtsAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (resume: string, jd: string) => {
    setStep(AppStep.ANALYZING);
    setError(null);
    try {
      const analysisResult = await analyzeResumeWithGemini(resume, jd);
      setResult(analysisResult);
      setStep(AppStep.RESULTS);
    } catch (err: any) {
      setError(err.message || "Something went wrong during analysis.");
      setStep(AppStep.INPUT);
    }
  };

  const handleReset = () => {
    setStep(AppStep.INPUT);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Background decoration */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-violet-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <nav className="relative z-10 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={handleReset}>
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">R</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-800">ResumeGen Pro</span>
            </div>
            <div>
               <a href="#" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">Documentation</a>
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
        {error && (
          <div className="w-full max-w-3xl mx-auto mt-6 px-4 animate-fade-in">
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl relative" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          </div>
        )}

        {step === AppStep.INPUT || step === AppStep.ANALYZING ? (
          <InputForm onAnalyze={handleAnalyze} isAnalyzing={step === AppStep.ANALYZING} />
        ) : (
          result && <ResultsDashboard result={result} onReset={handleReset} />
        )}
      </main>

      <footer className="relative z-10 py-6 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} ResumeGen Pro. Powered by Google Gemini 2.5 Flash.</p>
      </footer>
    </div>
  );
};

export default App;