import React from 'react';
import { Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  Calendar, 
  ChevronRight, 
  FileText, 
  MessageSquare,
  Sparkles
} from 'lucide-react';

export default function StudentDashboard() {
  const { currentUser, evaluations, studentResults } = useEval();

  // Find evaluated exams for the logged in student
  const studentId = currentUser?.id || 'S01';
  const studentName = currentUser?.name || 'Alexander Wright';

  const studentExams = evaluations.filter(ev => {
    // Has grades in studentResults
    return studentResults[studentId]?.[ev.id] !== undefined;
  });

  // Calculate student average score across completed exams
  let totalScoreSum = 0;
  let totalMaxSum = 0;

  studentExams.forEach(ev => {
    const grades = studentResults[studentId][ev.id];
    const totalMax = ev.questions.reduce((sum, q) => sum + q.maxMarks, 0);
    
    let totalScore = 0;
    ev.questions.forEach(q => {
      totalScore += grades[q.id]?.score || 0;
    });

    totalScoreSum += totalScore;
    totalMaxSum += totalMax;
  });

  const avgPercentage = totalMaxSum > 0 ? Math.round((totalScoreSum / totalMaxSum) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Student Greeting Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-900/40 via-indigo-900/30 to-slate-900/40 border border-slate-800/80 backdrop-blur-sm relative overflow-hidden">
        {/* Sparkle badge */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl -z-10 animate-pulse-slow"></div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">Student Portal</span>
            <h1 className="text-xl font-bold text-white tracking-tight">Welcome Back, {studentName}!</h1>
            <p className="text-xs text-slate-400">View your grades, detailed AI criteria feedback, and ask the Doubt Assistant questions.</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-950/60 border border-slate-850 px-4 py-2.5 rounded-xl shrink-0">
            <Award className="w-5 h-5 text-purple-400" />
            <div>
              <span className="text-[9px] text-slate-500 uppercase tracking-widest block">Average Score</span>
              <span className="text-sm font-bold text-white block mt-0.5">{avgPercentage > 0 ? `${avgPercentage}%` : 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Exam results list */}
      <div className="space-y-4">
        <h3 className="font-bold text-white text-base">Your Evaluated Exams</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {studentExams.map(ev => {
            const grades = studentResults[studentId][ev.id];
            const maxMarks = ev.questions.reduce((sum, q) => sum + q.maxMarks, 0);
            
            let totalScore = 0;
            ev.questions.forEach(q => {
              totalScore += grades[q.id]?.score || 0;
            });
            const percent = Math.round((totalScore / maxMarks) * 100);

            return (
              <div 
                key={ev.id}
                className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between gap-5 hover:border-slate-700/60 transition"
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-[10px] font-bold bg-slate-950 text-slate-400 border border-slate-850 px-2 py-0.5 rounded uppercase tracking-wider">
                      {ev.class}
                    </span>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {ev.date}
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-sm leading-snug">{ev.title}</h4>
                </div>

                <div className="flex justify-between items-center border-t border-slate-850 pt-4">
                  <div>
                    <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest block">Total Marks</span>
                    <span className="text-base font-extrabold text-white block mt-0.5">{totalScore.toFixed(1)} <span className="text-xs text-slate-500">/ {maxMarks}</span></span>
                  </div>
                  
                  <div className="text-right flex items-center gap-3">
                    <div className="hidden sm:block">
                      <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest block">Result Class</span>
                      <span className={`text-xs font-bold block mt-0.5 ${
                        percent >= 80 ? 'text-emerald-400' :
                        percent >= 60 ? 'text-purple-400' :
                        'text-amber-400'
                      }`}>{percent >= 80 ? 'Excellent' : percent >= 60 ? 'Satisfactory' : 'Needs Review'}</span>
                    </div>
                    <Link
                      to={`/student/exam/${ev.id}`}
                      className="p-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow shadow-purple-600/10 transition"
                      title="View Detailed Results"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>

              </div>
            );
          })}

          {studentExams.length === 0 && (
            <div className="col-span-2 text-center py-12 bg-slate-900/20 border border-dashed border-slate-800 rounded-2xl text-slate-500 text-xs italic">
              No evaluated exams found for your account. Please notify your course coordinator.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
