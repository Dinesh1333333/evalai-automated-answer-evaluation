import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  BarChart3, 
  Grid, 
  TrendingUp, 
  HelpCircle, 
  AlertCircle,
  FileCheck,
  Percent
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Cell,
  PieChart,
  Pie
} from 'recharts';

export default function AnalyticsDashboard() {
  const { evalId } = useParams();
  const { evaluations, getMatrix } = useEval();

  const currentEval = evaluations.find(e => e.id === evalId);
  const rows = getMatrix(evalId);

  if (!currentEval) {
    return <div className="text-center py-12 text-slate-400">Evaluation not found.</div>;
  }

  const maxMarks = currentEval.questions.reduce((sum, q) => sum + q.maxMarks, 0);

  // 1. Calculate question-wise difficulty averages
  const questionDifficultyData = currentEval.questions.map(q => {
    const totalQScore = rows.reduce((sum, r) => sum + (r[q.id] || 0), 0);
    const avgScore = rows.length > 0 ? (totalQScore / rows.length) : 0;
    const avgPercent = q.maxMarks > 0 ? Math.round((avgScore / q.maxMarks) * 100) : 0;
    
    return {
      name: q.id,
      description: q.text.substring(0, 20) + '...',
      averagePercentage: avgPercent,
      avgScore: parseFloat(avgScore.toFixed(1)),
      max: q.maxMarks
    };
  });

  // 2. Section comparison averages
  let totalSecA = 0, totalSecB = 0;
  rows.forEach(r => {
    totalSecA += r.sectionA || 0;
    totalSecB += r.sectionB || 0;
  });
  const avgSecA = rows.length > 0 ? parseFloat((totalSecA / rows.length).toFixed(1)) : 0;
  const avgSecB = rows.length > 0 ? parseFloat((totalSecB / rows.length).toFixed(1)) : 0;

  const sectionData = [
    { name: 'Section A (Core)', average: avgSecA, max: 25 },
    { name: 'Section B (Code/Apps)', average: avgSecB, max: 25 }
  ];

  // 3. Grade range brackets count for Pie Chart
  const gradeDistribution = [
    { name: 'Excellent (A: 90%+)', value: 0, color: '#10b981' },
    { name: 'Good (B: 75-89%)', value: 0, color: '#8b5cf6' },
    { name: 'Average (C: 60-74%)', value: 0, color: '#3b82f6' },
    { name: 'Needs Work (<60%)', value: 0, color: '#f59e0b' }
  ];

  rows.forEach(r => {
    const pct = (r.total / maxMarks) * 100;
    if (pct >= 90) gradeDistribution[0].value++;
    else if (pct >= 75) gradeDistribution[1].value++;
    else if (pct >= 60) gradeDistribution[2].value++;
    else gradeDistribution[3].value++;
  });

  // Calculate difficulty index comment
  // Hardest question has the lowest average percentage
  const sortedByDiff = [...questionDifficultyData].sort((a,b) => a.averagePercentage - b.averagePercentage);
  const hardestQuestion = sortedByDiff[0];
  const easiestQuestion = sortedByDiff[sortedByDiff.length - 1];

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link 
          to={`/faculty/results/${evalId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Results List</span>
        </Link>
        <Link
          to={`/faculty/matrix/${evalId}`}
          className="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 transition flex items-center gap-1.5"
        >
          <Grid className="w-3.5 h-3.5 text-purple-400" />
          <span>Marks Matrix View</span>
        </Link>
      </div>

      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="bg-purple-600/10 border border-purple-500/30 p-2.5 rounded-xl">
            <BarChart3 className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Analytics Dashboard</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Deep academic insights & difficulty trends for <strong className="text-slate-350">{currentEval.title}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Actionable Insights banner */}
      {hardestQuestion && (
        <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/15 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
          <div className="text-xs">
            <span className="font-bold text-slate-200 uppercase tracking-widest block mb-1">AI Syllabus Recommendation</span>
            <p className="text-slate-400 leading-normal">
              Question <strong className="text-purple-400">{hardestQuestion.name}</strong> was the most challenging with an average score of <strong className="text-slate-200">{hardestQuestion.averagePercentage}%</strong>. Students struggled primarily with completeness in code derivations. Consider reviewing cycles detection in your next lecture.
              Conversely, <strong className="text-emerald-400">{easiestQuestion.name}</strong> had the highest performance score of <strong className="text-slate-200">{easiestQuestion.averagePercentage}%</strong>.
            </p>
          </div>
        </div>
      )}

      {/* Recharts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: Question-wise difficulty */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col h-[350px]">
          <div className="border-b border-slate-800/60 pb-3 mb-6">
            <h3 className="font-bold text-white text-sm">Question Difficulty Mapping</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Showing average score percentage achieved by class</p>
          </div>

          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={questionDifficultyData} margin={{ top: 0, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} unit="%" />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontSize: '12px' }}
                  itemStyle={{ color: '#a78bfa', fontSize: '12px' }}
                  formatter={(value) => [`${value}%`, 'Average Score']}
                />
                <Bar dataKey="averagePercentage" fill="#8b5cf6" radius={[4, 4, 0, 0]}>
                  {questionDifficultyData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.averagePercentage < 70 ? 'url(#redGrad)' : 'url(#purpleGrad)'} 
                    />
                  ))}
                </Bar>
                
                <defs>
                  <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#7c3aed" />
                  </linearGradient>
                  <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fb7185" />
                    <stop offset="100%" stopColor="#e11d48" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card 2: Grade Boundary brackets */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col h-[350px]">
          <div className="border-b border-slate-800/60 pb-3 mb-6">
            <h3 className="font-bold text-white text-sm">Overall Grade Bracket Counts</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Distribution segment of students based on final scoring percent</p>
          </div>

          <div className="flex-1 w-full min-h-0 flex flex-col sm:flex-row items-center justify-around gap-4">
            <div className="w-[180px] h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gradeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                    itemStyle={{ fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 text-xs">
              {gradeDistribution.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                  <span className="text-slate-400">{item.name}:</span>
                  <span className="font-bold text-slate-200">{item.value} {item.value === 1 ? 'student' : 'students'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card 3: Section comparison */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col h-[300px] lg:col-span-2">
          <div className="border-b border-slate-800/60 pb-3 mb-6">
            <h3 className="font-bold text-white text-sm">Section-wise Performance Breakdown</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Average scores compared to section maximum scores (25.0 Marks each)</p>
          </div>

          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectionData} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                <XAxis type="number" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} domain={[0, 25]} />
                <YAxis dataKey="name" type="category" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  itemStyle={{ color: '#a78bfa', fontSize: '12px' }}
                />
                <Bar dataKey="average" fill="#6366f1" radius={[0, 4, 4, 0]} barSize={25} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
