import React from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  MessageSquare, 
  Brain, 
  Percent, 
  Calculator,
  Bot
} from 'lucide-react';

export default function StudentQuestionResult() {
  const { evalId, qId } = useParams();
  const location = useLocation();
  const { currentUser, evaluations, studentResults } = useEval();

  const queryParams = new URLSearchParams(location.search);
  const studentId = queryParams.get('demoUser') || currentUser?.id || 'S01';

  const currentEval = evaluations.find(e => e.id === evalId);
  const studentGrades = studentResults[studentId]?.[evalId];
  const qGrade = studentGrades?.[qId];
  const question = currentEval?.questions.find(q => q.id === qId);

  if (!currentEval || !question || !qGrade) {
    return <div className="text-center py-12 text-slate-400">Question or grading not found.</div>;
  }

  // Extract rubric configurations
  const weights = question.rubricWeights || { correctness: 40, conceptCoverage: 30, completeness: 20, relevance: 10 };
  const breakdown = qGrade.rubric_breakdown || { correctness: 100, conceptCoverage: 100, completeness: 100, relevance: 100 };

  // Verify the score calculation
  const correctnessCont = (breakdown.correctness * (weights.correctness / 100));
  const conceptCont = (breakdown.conceptCoverage * (weights.conceptCoverage / 100));
  const completenessCont = (breakdown.completeness * (weights.completeness / 100));
  const relevanceCont = (breakdown.relevance * (weights.relevance / 100));

  const totalWeightedPercent = correctnessCont + conceptCont + completenessCont + relevanceCont;
  const calculatedScore = (question.maxMarks * totalWeightedPercent) / 100;

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link 
          to={`/student/exam/${evalId}?demoUser=${studentId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Exam Overview</span>
        </Link>

        <Link
          to={`/student/exam/${evalId}/doubt?q=${qId}&demoUser=${studentId}`}
          className="px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center gap-1.5"
        >
          <Bot className="w-4 h-4" />
          <span>Ask Doubt Assistant</span>
        </Link>
      </div>

      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">{question.id} • {question.section}</span>
        <h1 className="text-lg font-bold text-white mt-2 leading-relaxed">{question.text}</h1>
        <div className="flex items-center gap-4 text-xs text-slate-400 mt-3 pt-3 border-t border-slate-800/40">
          <span>Max Marks: <strong className="text-slate-350">{question.maxMarks}</strong></span>
          <span>Score Achieved: <strong className="text-emerald-400">{qGrade.score}</strong></span>
        </div>
      </div>

      {/* Grid: Grading Lists & Formula Math */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side (Grid 2/3): Question detail points & text */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Reference Answers vs Digital transcript */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">Reference Model Answer</span>
              <p className="text-xs text-slate-300 bg-slate-950 border border-slate-850 p-4 rounded-xl leading-relaxed italic">
                "{question.expectedAnswer}"
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest block">Your Transcribed Response</span>
              <p className="text-xs text-slate-300 bg-slate-950 border border-slate-850 p-4 rounded-xl leading-relaxed">
                "{qGrade.transcript}"
              </p>
            </div>
          </div>

          {/* Correct / Missing / Incorrect Bullet lists */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-5">
            <h3 className="font-bold text-white text-sm border-b border-slate-800/60 pb-3">Evaluation Points Log</h3>

            <div className="space-y-4">
              {/* Correct Points */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-emerald-455 uppercase tracking-widest flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Correct Points Stated</span>
                </span>
                <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                  {qGrade.correct_points.map((p, i) => <li key={i}>{p}</li>)}
                  {qGrade.correct_points.length === 0 && <li className="italic text-slate-600 list-none pl-0">None identified.</li>}
                </ul>
              </div>

              {/* Missing Points */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-amber-455 uppercase tracking-widest flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Key Concepts Missing</span>
                </span>
                <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                  {qGrade.missing_points.map((p, i) => <li key={i} className="text-amber-300/90">{p}</li>)}
                  {qGrade.missing_points.length === 0 && <li className="italic text-slate-650 list-none pl-0">None! You covered all core concepts.</li>}
                </ul>
              </div>

              {/* Incorrect Points */}
              {qGrade.incorrect_points.length > 0 && (
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-red-455 uppercase tracking-widest flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                    <span>Incorrect Assertions / Errors</span>
                  </span>
                  <ul className="list-disc pl-5 text-xs text-slate-400 space-y-1">
                    {qGrade.incorrect_points.map((p, i) => <li key={i} className="text-red-400">{p}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Side (Grid 1/3): Weighted Math calculation */}
        <div className="space-y-6">
          
          {/* Detailed rubric scoring */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-5">
            <div className="border-b border-slate-800/60 pb-3">
              <h3 className="font-bold text-white text-sm">Grading Dimensions</h3>
              <p className="text-[10px] text-slate-500 mt-0.5">Scored out of 100 per metric weight</p>
            </div>

            <div className="space-y-4">
              {/* Correctness */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Correctness (Weight: {weights.correctness}%)</span>
                  <span className="font-bold text-slate-200">{breakdown.correctness} / 100</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full" style={{ width: `${breakdown.correctness}%` }}></div>
                </div>
              </div>

              {/* Concept Coverage */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Concept Coverage (Weight: {weights.conceptCoverage}%)</span>
                  <span className="font-bold text-slate-200">{breakdown.conceptCoverage} / 100</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full" style={{ width: `${breakdown.conceptCoverage}%` }}></div>
                </div>
              </div>

              {/* Completeness */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Completeness (Weight: {weights.completeness}%)</span>
                  <span className="font-bold text-slate-200">{breakdown.completeness} / 100</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full" style={{ width: `${breakdown.completeness}%` }}></div>
                </div>
              </div>

              {/* Relevance */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Relevance (Weight: {weights.relevance}%)</span>
                  <span className="font-bold text-slate-200">{breakdown.relevance} / 100</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-purple-500 h-full" style={{ width: `${breakdown.relevance}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Mathematical verification details */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-350">
              <Calculator className="w-4 h-4 text-purple-400" />
              <span>Scoring Computation Math</span>
            </div>

            <div className="space-y-2 text-[11px] text-slate-400 leading-normal bg-slate-950 border border-slate-850 p-4.5 rounded-xl font-mono">
              <div className="flex justify-between">
                <span>Correctness:</span>
                <span>+{correctnessCont.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Concepts:</span>
                <span>+{conceptCont.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span>Completeness:</span>
                <span>+{completenessCont.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between pb-2 border-b border-slate-850">
                <span>Relevance:</span>
                <span>+{relevanceCont.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between pt-1 font-bold text-slate-200">
                <span>Total Score:</span>
                <span>{totalWeightedPercent.toFixed(1)}%</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-850 font-bold text-white text-xs">
                <span>Final Score:</span>
                <span>{(calculatedScore).toFixed(1)} / {question.maxMarks}</span>
              </div>
            </div>
            
            <p className="text-[10px] text-slate-500 leading-normal text-center italic">
              Score = Max Marks * (Weighted Dimensions Sum) / 100
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
