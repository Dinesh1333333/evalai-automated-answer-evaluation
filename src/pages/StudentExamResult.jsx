import React from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  Award, 
  MessageSquare, 
  ChevronRight, 
  FileText, 
  CheckCircle,
  HelpCircle,
  Activity,
  Bot
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

export default function StudentExamResult() {
  const { evalId } = useParams();
  const location = useLocation();
  const { currentUser, evaluations, studentResults, getMatrix } = useEval();

  // Faculty can view details of any student by passing ?demoUser=Sxx in query
  const queryParams = new URLSearchParams(location.search);
  const studentId = queryParams.get('demoUser') || currentUser?.id || 'S01';

  const currentEval = evaluations.find(e => e.id === evalId);
  const studentGrades = studentResults[studentId]?.[evalId];

  if (!currentEval || !studentGrades) {
    return <div className="text-center py-12 text-slate-400">Evaluation or student results not found.</div>;
  }

  const maxMarks = currentEval.questions.reduce((sum, q) => sum + q.maxMarks, 0);
  
  // Calculate total marks achieved
  let totalScore = 0;
  let sectionAScore = 0;
  let sectionBScore = 0;

  currentEval.questions.forEach(q => {
    const qScore = studentGrades[q.id]?.score || 0;
    totalScore += qScore;
    if (q.section.toLowerCase().includes('section a')) {
      sectionAScore += qScore;
    } else {
      sectionBScore += qScore;
    }
  });

  const percentage = Math.round((totalScore / maxMarks) * 100);

  // Recharts: Compare Student Score vs Class Average
  const allRows = getMatrix(evalId);
  const chartComparisonData = currentEval.questions.map(q => {
    // Calculate class average for this question
    const totalQScore = allRows.reduce((sum, r) => sum + (r[q.id] || 0), 0);
    const avgScore = allRows.length > 0 ? parseFloat((totalQScore / allRows.length).toFixed(1)) : 0;
    const studentScore = studentGrades[q.id]?.score || 0;

    return {
      name: q.id,
      "Your Score": studentScore,
      "Class Avg": avgScore,
      max: q.maxMarks
    };
  });

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <Link 
          to={currentUser?.role === 'faculty' ? `/faculty/results/${evalId}` : "/student"}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{currentUser?.role === 'faculty' ? 'Back to Results List' : 'Back to Dashboard'}</span>
        </Link>
      </div>

      {/* Title Header */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div>
          <span className="text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded uppercase tracking-wider">
            Evaluation Details
          </span>
          <h1 className="text-xl font-bold text-white tracking-tight mt-2">{currentEval.title}</h1>
          <p className="text-xs text-slate-400 mt-1">Student: <strong className="text-slate-300">{allRows.find(r=>r.studentId === studentId)?.studentName} ({studentId})</strong></p>
        </div>

        <div className="flex gap-6 border-t md:border-t-0 border-slate-800 pt-4 md:pt-0">
          <div>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block">Your Score</span>
            <span className="text-base font-bold text-white block mt-0.5">{totalScore.toFixed(1)} <span className="text-xs text-slate-450">/ {maxMarks}</span></span>
          </div>
          <div className="w-px bg-slate-850 self-stretch"></div>
          <div>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest block">Percentage</span>
            <span className={`text-base font-bold block mt-0.5 ${percentage >= 80 ? 'text-emerald-450' : 'text-purple-450'}`}>{percentage}%</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Comparison Chart & Sections Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Recharts comparison bar */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col h-[320px]">
          <div className="border-b border-slate-800/60 pb-3 mb-6 flex justify-between items-center">
            <div>
              <h3 className="font-bold text-white text-sm">Question Performance Analysis</h3>
              <p className="text-[10px] text-slate-500 mt-0.5">Your scores compared to the class average</p>
            </div>
            <span className="text-[10px] text-slate-550 flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-purple-450" /> Class Metrics
            </span>
          </div>

          <div className="flex-1 w-full min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartComparisonData} margin={{ top: 0, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} />
                <YAxis stroke="rgba(255,255,255,0.4)" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontSize: '12px' }}
                  itemStyle={{ fontSize: '11px' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', pt: 10 }} />
                <Bar dataKey="Your Score" fill="#a78bfa" radius={[3, 3, 0, 0]} />
                <Bar dataKey="Class Avg" fill="rgba(255,255,255,0.15)" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Section A / Section B splits */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between gap-4">
          <div className="border-b border-slate-800/60 pb-3">
            <h3 className="font-bold text-white text-sm">Marks Split by Division</h3>
            <p className="text-[10px] text-slate-500 mt-0.5">Section performance ratios</p>
          </div>

          <div className="space-y-4 flex-grow py-2">
            {/* Section A */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-350">
                <span>Section A (Core Concepts)</span>
                <span>{sectionAScore} / 25</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-900">
                <div className="bg-purple-500 h-full rounded-full" style={{ width: `${(sectionAScore/25)*100}%` }}></div>
              </div>
            </div>

            {/* Section B */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-350">
                <span>Section B (Code & Applications)</span>
                <span>{sectionBScore} / 25</span>
              </div>
              <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-900">
                <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${(sectionBScore/25)*100}%` }}></div>
              </div>
            </div>
          </div>

          <div className="space-y-2 w-full mt-4">
            <Link
              to={`/student/exam/${evalId}/transcript?demoUser=${studentId}`}
              className="w-full py-2.5 rounded-xl text-xs font-semibold bg-slate-950 border border-slate-800 hover:bg-slate-900 text-slate-200 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-purple-400" />
              <span>View Digital Handwriting Transcript</span>
            </Link>

            <Link
              to={`/student/exam/${evalId}/doubt?q=general&demoUser=${studentId}`}
              className="w-full py-2.5 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Bot className="w-4 h-4" />
              <span>Ask Exam Doubt Assistant</span>
            </Link>
          </div>
        </div>

      </div>

      {/* Question Cards List */}
      <div className="space-y-4">
        <h3 className="font-bold text-white text-base">Question-by-Question Grading</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentEval.questions.map((q, idx) => {
            const qGrade = studentGrades[q.id];
            const qScore = qGrade?.score || 0;
            const qPercent = Math.round((qScore / q.maxMarks) * 100);

            return (
              <div 
                key={q.id}
                className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm hover:border-slate-700/60 transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">{q.id} • {q.section}</span>
                    <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full ${
                      qPercent >= 80 ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      qPercent >= 60 ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {qScore} / {q.maxMarks}
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-xs leading-normal truncate">{q.text}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed italic">"{qGrade?.feedback}"</p>
                </div>

                <div className="border-t border-slate-850 pt-3">
                  <Link
                    to={`/student/exam/${evalId}/question/${q.id}?demoUser=${studentId}`}
                    className="w-full py-2.5 rounded-xl text-[10px] font-bold bg-slate-950 border border-slate-850 hover:bg-slate-900 text-slate-300 hover:text-white transition flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>View Detailed Rubric Breakdown</span>
                    <ChevronRight className="w-3.5 h-3.5 text-purple-400" />
                  </Link>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
