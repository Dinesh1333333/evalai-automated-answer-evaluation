import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  Grid, 
  BarChart3, 
  Search, 
  UserCheck, 
  ChevronRight,
  TrendingUp,
  User,
  GraduationCap
} from 'lucide-react';

export default function EvaluationResults() {
  const { evalId } = useParams();
  const { evaluations, getMatrix } = useEval();

  const currentEval = evaluations.find(e => e.id === evalId);
  const rows = getMatrix(evalId);

  const [searchTerm, setSearchTerm] = useState('');

  if (!currentEval) {
    return <div className="text-center py-12 text-slate-400">Evaluation not found.</div>;
  }

  const maxPossibleMarks = currentEval.questions.reduce((sum, q) => sum + q.maxMarks, 0);

  // Filter based on search term
  const filteredRows = rows.filter(row => 
    row.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    row.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate quick metrics for this specific evaluation
  const totalScores = rows.map(r => r.total);
  const classAvg = totalScores.length > 0 ? (totalScores.reduce((a,b)=>a+b, 0) / totalScores.length).toFixed(1) : 0;
  const highGrade = totalScores.length > 0 ? Math.max(...totalScores).toFixed(1) : 0;

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link 
          to="/faculty"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Dashboard</span>
        </Link>

        {/* Shortcuts */}
        <div className="flex items-center gap-2">
          <Link
            to={`/faculty/matrix/${evalId}`}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 transition flex items-center gap-1.5"
          >
            <Grid className="w-3.5 h-3.5 text-purple-400" />
            <span>Marks Matrix</span>
          </Link>
          <Link
            to={`/faculty/analytics/${evalId}`}
            className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 transition flex items-center gap-1.5"
          >
            <BarChart3 className="w-3.5 h-3.5 text-purple-400" />
            <span>Analytics Dashboard</span>
          </Link>
        </div>
      </div>

      {/* Header banner */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <span className="text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
            Evaluation Results
          </span>
          <h1 className="text-xl font-bold text-white tracking-tight mt-2">{currentEval.title}</h1>
          <p className="text-xs text-slate-400 mt-1">Class: <strong className="text-slate-350">{currentEval.class} (Sec {currentEval.section})</strong> • Total Graded Students: <strong className="text-slate-350">{rows.length}</strong></p>
        </div>

        {/* Quick summary numbers */}
        <div className="flex gap-6 border-t md:border-t-0 border-slate-800 pt-4 md:pt-0">
          <div>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block">Class Average</span>
            <span className="text-base font-bold text-white block mt-0.5">{classAvg} <span className="text-xs text-slate-450">/ {maxPossibleMarks}</span></span>
          </div>
          <div className="w-px bg-slate-850 self-stretch"></div>
          <div>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block">Highest Mark</span>
            <span className="text-base font-bold text-emerald-450 block mt-0.5">{highGrade} <span className="text-xs text-slate-450">/ {maxPossibleMarks}</span></span>
          </div>
        </div>
      </div>

      {/* Search and List */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-4">
        
        {/* Search */}
        <div className="relative max-w-sm">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search student name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-650 transition text-xs"
          />
        </div>

        {/* Results table */}
        <div className="border border-slate-850 rounded-xl overflow-hidden">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-850 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="p-4">Student</th>
                <th className="p-4">Section A</th>
                <th className="p-4">Section B</th>
                <th className="p-4">Total Score</th>
                <th className="p-4 text-center">Percentage</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850 text-slate-300">
              {filteredRows.map((row) => {
                const percentage = Math.round((row.total / maxPossibleMarks) * 100);
                
                return (
                  <tr key={row.studentId} className="hover:bg-slate-900/20 transition">
                    <td className="p-4 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                        <GraduationCap className="w-4 h-4 text-slate-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-200">{row.studentName}</p>
                        <p className="text-[10px] text-slate-500">{row.studentId}</p>
                      </div>
                    </td>
                    <td className="p-4 font-medium text-slate-350">{row.sectionA} / 25</td>
                    <td className="p-4 font-medium text-slate-350">{row.sectionB} / 25</td>
                    <td className="p-4 font-bold text-white">{row.total} / {maxPossibleMarks}</td>
                    <td className="p-4 text-center">
                      <span className={`px-2 py-0.5 rounded font-semibold text-[10px] ${
                        percentage >= 80 ? 'bg-emerald-500/10 text-emerald-400' :
                        percentage >= 60 ? 'bg-purple-500/10 text-purple-400' :
                        'bg-amber-500/10 text-amber-400'
                      }`}>
                        {percentage}%
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      {/* Action buttons link to Student Result or Specific Q evaluations */}
                      <Link
                        to={`/student/exam/${evalId}?demoUser=${row.studentId}`}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-[10px] font-semibold text-slate-300 hover:text-white transition"
                      >
                        <span>View Evaluation details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                );
              })}

              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-8 text-slate-500 italic">No matching students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
