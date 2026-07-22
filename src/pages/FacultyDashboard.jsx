import React from 'react';
import { Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  Users, 
  BookOpen, 
  Award, 
  BarChart3, 
  PlusCircle, 
  Clock, 
  ChevronRight, 
  TrendingUp,
  FileCheck
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

export default function FacultyDashboard() {
  const { evaluations, getMatrix } = useEval();

  // Find completed evaluations to extract average score
  const completedEvals = evaluations.filter(e => e.status === 'Completed');
  
  // Calculate average, high, low score overall across completed evaluations
  let totalScoreSum = 0;
  let totalMaxMarksSum = 0;
  let totalStudentsGraded = 0;
  let scoresList = [];

  completedEvals.forEach(ev => {
    const rows = getMatrix(ev.id);
    const maxPossible = ev.questions.reduce((acc, q) => acc + q.maxMarks, 0);
    
    rows.forEach(r => {
      scoresList.push((r.total / maxPossible) * 100);
      totalScoreSum += r.total;
      totalMaxMarksSum += maxPossible;
      totalStudentsGraded++;
    });
  });

  const overallAvgPercentage = totalStudentsGraded > 0 
    ? Math.round((totalScoreSum / totalMaxMarksSum) * 100) 
    : 0;
  
  const highPercentage = scoresList.length > 0 ? Math.round(Math.max(...scoresList)) : 0;
  const lowPercentage = scoresList.length > 0 ? Math.round(Math.min(...scoresList)) : 0;

  // Recharts: Performance distribution data based on evaluation E01
  const chartData = [
    { range: '0-50%', count: 0 },
    { range: '50-60%', count: 1 },
    { range: '60-70%', count: 3 },
    { range: '70-80%', count: 4 },
    { range: '80-90%', count: 1 },
    { range: '90-100%', count: 1 }
  ];

  // Dynamic calculations based on S01-S10 grades on E01
  if (completedEvals.length > 0) {
    const mainEval = completedEvals[0]; // E01
    const rows = getMatrix(mainEval.id);
    const maxPoss = mainEval.questions.reduce((acc, q) => acc + q.maxMarks, 0);
    
    // Reset count
    chartData.forEach(c => c.count = 0);
    
    rows.forEach(r => {
      const pct = (r.total / maxPoss) * 100;
      if (pct < 50) chartData[0].count++;
      else if (pct < 60) chartData[1].count++;
      else if (pct < 70) chartData[2].count++;
      else if (pct < 80) chartData[3].count++;
      else if (pct < 90) chartData[4].count++;
      else chartData[5].count++;
    });
  }

  // Helper for status badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <span className="px-2.5 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">Graded</span>;
      case 'Processing':
        return <span className="px-2.5 py-1 text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full animate-pulse">Processing</span>;
      case 'Uploaded':
        return <span className="px-2.5 py-1 text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">Ready for AI</span>;
      default:
        return <span className="px-2.5 py-1 text-xs font-semibold bg-slate-800 text-slate-400 border border-slate-700/50 rounded-full">Draft</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Faculty Dashboard</h1>
          <p className="text-sm text-slate-400">Overview of your class evaluations and grading pipeline</p>
        </div>
        <Link
          to="/faculty/create"
          className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center justify-center gap-2 group self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>New Evaluation</span>
        </Link>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Evaluations</span>
            <span className="text-2xl font-bold text-white mt-1.5 block">{evaluations.length}</span>
            <span className="text-xs text-slate-500 mt-1 block">Total exams created</span>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/20 p-3 rounded-xl">
            <BookOpen className="w-6 h-6 text-purple-400" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Students Evaluated</span>
            <span className="text-2xl font-bold text-white mt-1.5 block">{totalStudentsGraded}</span>
            <span className="text-xs text-emerald-400 mt-1 block flex items-center gap-1 font-medium">
              <Users className="w-3.5 h-3.5" /> Checked
            </span>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl">
            <Users className="w-6 h-6 text-blue-400" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Average Grade</span>
            <span className="text-2xl font-bold text-white mt-1.5 block">{overallAvgPercentage}%</span>
            <span className="text-xs text-purple-400 mt-1 block flex items-center gap-1 font-medium">
              <TrendingUp className="w-3.5 h-3.5" /> Class performance
            </span>
          </div>
          <div className="bg-indigo-500/10 border border-indigo-500/20 p-3 rounded-xl">
            <Award className="w-6 h-6 text-indigo-400" />
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Grade Range</span>
            <span className="text-2xl font-bold text-white mt-1.5 block">{lowPercentage}% – {highPercentage}%</span>
            <span className="text-xs text-slate-500 mt-1 block">Highest vs Lowest score</span>
          </div>
          <div className="bg-pink-500/10 border border-pink-500/20 p-3 rounded-xl">
            <BarChart3 className="w-6 h-6 text-pink-400" />
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Evaluations & Class performance charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Recent Evaluations */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
            <h3 className="font-bold text-white text-base">Recent Evaluations</h3>
            <span className="text-xs text-slate-500">Live Status</span>
          </div>

          <div className="space-y-3">
            {evaluations.map((ev) => {
              const totalMarks = ev.questions.reduce((sum, q) => sum + q.maxMarks, 0);
              
              // Define path based on evaluation status
              let destPath = `/faculty/upload-paper/${ev.id}`;
              if (ev.status === 'Uploaded') destPath = `/faculty/answer-key/${ev.id}`;
              if (ev.status === 'Processing') destPath = `/faculty/processing/${ev.id}`;
              if (ev.status === 'Completed') destPath = `/faculty/results/${ev.id}`;

              return (
                <div 
                  key={ev.id}
                  className="p-4 rounded-xl bg-slate-950 border border-slate-850 hover:border-slate-800 transition flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-white text-sm">{ev.title}</span>
                      {getStatusBadge(ev.status)}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-slate-400">
                      <span>Class: <strong className="text-slate-300">{ev.class} (Sec {ev.section})</strong></span>
                      <span>Questions: <strong className="text-slate-300">{ev.questions.length}</strong></span>
                      <span>Total Marks: <strong className="text-slate-300">{totalMarks}</strong></span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 border-t border-slate-900/80 sm:border-0 pt-3 sm:pt-0">
                    <span className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {ev.date}
                    </span>
                    <Link
                      to={destPath}
                      className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-200 rounded-lg border border-slate-800 transition flex items-center gap-1 group/btn"
                    >
                      <span>{ev.status === 'Completed' ? 'View Results' : 'Continue Pipeline'}</span>
                      <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Score Distribution chart */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col">
          <div className="border-b border-slate-800/60 pb-3 mb-6">
            <h3 className="font-bold text-white text-base">Class Performance</h3>
            <p className="text-xs text-slate-400 mt-0.5">Grade distribution from last evaluated exam</p>
          </div>

          {completedEvals.length > 0 ? (
            <div className="flex-1 min-h-[220px] w-full">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="range" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                    labelStyle={{ color: '#fff', fontSize: '12px' }}
                    itemStyle={{ color: '#a78bfa', fontSize: '12px' }}
                  />
                  <Bar dataKey="count" fill="url(#barGradient)" radius={[4, 4, 0, 0]}>
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.85} />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity={0.2} />
                      </linearGradient>
                    </defs>
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
                <FileCheck className="w-3.5 h-3.5 text-purple-400" />
                <span>Showing grades of <strong>{completedEvals[0]?.title}</strong></span>
              </div>
            </div>
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center text-center p-6 border border-dashed border-slate-800 rounded-xl">
              <BarChart3 className="w-8 h-8 text-slate-650 mb-2" />
              <p className="text-xs text-slate-500">No completed evaluations found. Create an evaluation to run analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
