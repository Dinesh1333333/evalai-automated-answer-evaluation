import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { ArrowLeft, BookOpen, Calendar, HelpCircle, Save } from 'lucide-react';

export default function CreateEvaluation() {
  const { createEvaluation } = useEval();
  const navigate = useNavigate();

  const [examName, setExamName] = useState('');
  const [subjectCode, setSubjectCode] = useState('');
  const [className, setClassName] = useState('CS-201');
  const [section, setSection] = useState('A');
  const [maxMarks, setMaxMarks] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!examName || !subjectCode || !className || !section) {
      setError('Please fill out all required fields.');
      return;
    }

    const evalId = createEvaluation(examName, subjectCode, className, section, maxMarks);
    navigate(`/faculty/upload-paper/${evalId}`);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Back button */}
      <div>
        <Link 
          to="/faculty"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </Link>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Create Evaluation</h1>
        <p className="text-sm text-slate-400">Initialize a new exam grading session. The AI will extract questions from the paper uploaded in the next step.</p>
      </div>

      {/* Form Card */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <p className="text-xs font-semibold text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Exam Name *</label>
              <input
                type="text"
                placeholder="e.g. Data Structures & Algorithms - Midterm"
                value={examName}
                onChange={(e) => { setExamName(e.target.value); setError(''); }}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-600 transition text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Subject / Course Code *</label>
              <input
                type="text"
                placeholder="e.g. CS-201"
                value={subjectCode}
                onChange={(e) => { setSubjectCode(e.target.value); setError(''); }}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-600 transition text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Class Name / Semester *</label>
              <input
                type="text"
                placeholder="e.g. CS-201"
                value={className}
                onChange={(e) => { setClassName(e.target.value); setError(''); }}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-600 transition text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Section *</label>
              <input
                type="text"
                placeholder="e.g. A"
                value={section}
                onChange={(e) => { setSection(e.target.value); setError(''); }}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-600 transition text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Maximum Marks (Optional)</label>
              <input
                type="number"
                placeholder="e.g. 50"
                value={maxMarks}
                onChange={(e) => setMaxMarks(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-655 transition text-sm"
              />
            </div>
          </div>

          <div className="border-t border-slate-800/60 pt-5 flex items-center justify-end gap-3 mt-6">
            <Link
              to="/faculty"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-350 transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save & Continue</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
