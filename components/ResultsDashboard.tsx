import React, { useState } from 'react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip
} from 'recharts';
import { AtsAnalysisResult } from '../types';
import { CheckCircle, XCircle, AlertTriangle, FileText, ArrowRight, Download, Copy, RefreshCw } from 'lucide-react';

interface ResultsDashboardProps {
  result: AtsAnalysisResult;
  onReset: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({ result, onReset }) => {
  const [activeTab, setActiveTab] = useState<'analysis' | 'resume'>('analysis');

  const scoreData = [
    { name: 'Match', value: result.overallScore },
    { name: 'Gap', value: 100 - result.overallScore },
  ];

  const radarData = [
    { subject: 'Skills', A: result.scores.skillsMatch, fullMark: 100 },
    { subject: 'Experience', A: result.scores.experienceMatch, fullMark: 100 },
    { subject: 'Impact', A: result.scores.impact, fullMark: 100 },
    { subject: 'Formatting', A: result.scores.formatting, fullMark: 100 },
  ];

  const COLORS = result.overallScore > 75 ? ['#10b981', '#e2e8f0'] : result.overallScore > 50 ? ['#f59e0b', '#e2e8f0'] : ['#ef4444', '#e2e8f0'];

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result.improvedResumeMarkdown);
    alert("Copied markdown to clipboard!");
  };

  const downloadFile = () => {
    const element = document.createElement("a");
    const file = new Blob([result.improvedResumeMarkdown], {type: 'text/markdown'});
    element.href = URL.createObjectURL(file);
    element.download = "optimized-resume.md";
    document.body.appendChild(element); 
    element.click();
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 animate-fade-in-up pb-20">
      
      {/* Header / Nav */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-3xl font-bold text-slate-800">Analysis Report</h2>
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button 
            onClick={() => setActiveTab('analysis')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'analysis' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            ATS Analysis
          </button>
          <button 
            onClick={() => setActiveTab('resume')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'resume' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-50'}`}
          >
            Rewritten Resume
          </button>
        </div>
        <button 
          onClick={onReset}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600 font-medium px-4 py-2"
        >
          <RefreshCw className="w-4 h-4" />
          New Scan
        </button>
      </div>

      {activeTab === 'analysis' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Score Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 lg:col-span-1">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">ATS Match Score</h3>
            <div className="h-64 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={scoreData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                    startAngle={90}
                    endAngle={-270}
                  >
                    {scoreData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-4xl font-bold text-slate-800">{result.overallScore}%</span>
                <span className="text-sm text-slate-400 font-medium uppercase tracking-wider">Match</span>
              </div>
            </div>
            
            <div className="mt-4 pt-6 border-t border-slate-100">
              <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 text-center">Breakdown</h4>
              <div className="h-48">
                 <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name="Score"
                      dataKey="A"
                      stroke="#6366f1"
                      fill="#818cf8"
                      fillOpacity={0.3}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Details Column 1 */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex-grow">
               <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                 <CheckCircle className="w-5 h-5 text-emerald-500" /> Strengths
               </h3>
               <ul className="space-y-3">
                 {result.strengths.map((item, idx) => (
                   <li key={idx} className="text-slate-600 text-sm flex items-start gap-2">
                     <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0"></span>
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex-grow">
               <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                 <AlertTriangle className="w-5 h-5 text-amber-500" /> Missing Keywords
               </h3>
               <div className="flex flex-wrap gap-2">
                 {result.missingKeywords.length > 0 ? (
                    result.missingKeywords.map((keyword, idx) => (
                      <span key={idx} className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full border border-amber-100">
                        {keyword}
                      </span>
                    ))
                 ) : (
                   <span className="text-slate-400 text-sm italic">Great job! No major keywords missing.</span>
                 )}
               </div>
            </div>
          </div>

          {/* Details Column 2 */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex-grow">
               <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                 <XCircle className="w-5 h-5 text-rose-500" /> Weaknesses
               </h3>
               <ul className="space-y-3">
                 {result.weaknesses.map((item, idx) => (
                   <li key={idx} className="text-slate-600 text-sm flex items-start gap-2">
                     <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-400 flex-shrink-0"></span>
                     {item}
                   </li>
                 ))}
               </ul>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex-grow border-l-4 border-l-indigo-500">
               <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                 <ArrowRight className="w-5 h-5 text-indigo-500" /> Action Plan
               </h3>
               <ul className="space-y-3">
                 {result.actionableSteps.map((item, idx) => (
                   <li key={idx} className="text-slate-600 text-sm flex items-start gap-2">
                     <span className="mt-1 font-bold text-indigo-200 text-xs">{idx + 1}.</span>
                     {item}
                   </li>
                 ))}
               </ul>
            </div>
          </div>

        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
               <FileText className="w-5 h-5 text-indigo-600" />
               <span className="font-semibold text-slate-700">Optimized Resume Preview</span>
            </div>
            <div className="flex gap-2">
              <button onClick={copyToClipboard} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600 border border-transparent hover:border-slate-200 hover:shadow-sm" title="Copy Markdown">
                <Copy className="w-4 h-4" />
              </button>
              <button onClick={downloadFile} className="p-2 hover:bg-white rounded-lg transition-colors text-slate-600 border border-transparent hover:border-slate-200 hover:shadow-sm" title="Download Markdown">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="lg:col-span-1 p-6 bg-indigo-50/30">
              <h4 className="font-bold text-indigo-900 mb-4">Rewritten Summary</h4>
              <p className="text-slate-700 text-sm leading-relaxed mb-6 bg-white p-4 rounded-xl border border-indigo-100 shadow-sm">
                {result.rewrittenSummary}
              </p>
              
              <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
                 <h5 className="text-yellow-800 font-semibold text-sm mb-2">Why this version?</h5>
                 <p className="text-yellow-700 text-xs">
                   This summary is tailored to the Job Description, emphasizing specific years of experience and key technologies mentioned in the requirements.
                 </p>
              </div>
            </div>

            <div className="lg:col-span-2 p-8 bg-white min-h-[600px]">
              <pre className="whitespace-pre-wrap font-mono text-sm text-slate-700 overflow-x-auto max-w-full">
                {result.improvedResumeMarkdown}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};