import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { Brain, CheckCircle2, Circle, Loader2, ArrowRight, Terminal } from 'lucide-react';

export default function EvaluationProcessing() {
  const { evalId } = useParams();
  const navigate = useNavigate();
  const { evaluations, runSimulatedEvaluation } = useEval();

  const currentEval = evaluations.find(e => e.id === evalId);

  const [activeStep, setActiveStep] = useState(0);
  const [logs, setLogs] = useState([]);
  const logEndRef = useRef(null);

  const pipelineSteps = [
    { label: 'Reading question paper reference layout', desc: 'Analyzing structures and approved rubrics' },
    { label: 'Segmenting student sheets', desc: 'Detecting handwriting boundaries per question region' },
    { label: 'Running handwriting OCR transcription', desc: 'Converting script glyphs to digital text' },
    { label: 'Semantic answer mapping', desc: 'Comparing student answers with expected model answers' },
    { label: 'Applying custom rubric weights', desc: 'Evaluating correctness, concepts, and completeness' },
    { label: 'Generating explainable feedbacks', desc: 'Writing detailed tips and point deductions summary' },
    { label: 'Saving marks matrix sheets', desc: 'Compiling grades into tabular structure' }
  ];

  const mockLogs = [
    "[SYSTEM] Initiating AI evaluation pipeline for CS-201.",
    "[SYSTEM] Loaded 4 evaluation rubrics.",
    "[LOAD] Mapping 10 uploaded student scripts...",
    "[OCR] Alexander Wright (S01): Sheet segment parsed.",
    "[OCR] Alexander Wright (S01): Transcribed Q1 (handwriting -> text) with 97% confidence.",
    "[EVAL] Alexander Wright (S01): Evaluating Q1: correctness=100%, coverage=100%, completeness=70%. Score=9.0/10",
    "[OCR] Alexander Wright (S01): Transcribed Q2. Graph Dijkstra path correct.",
    "[EVAL] Alexander Wright (S01): Evaluating Q2: correctness=80%, coverage=90%, completeness=60%. Score=11.5/15",
    "[OCR] Alexander Wright (S01): Transcribed Q3. Slow/Fast loop detection correct.",
    "[EVAL] Alexander Wright (S01): Evaluating Q3: correctness=100%, coverage=100%. Score=14.0/15",
    "[OCR] Alexander Wright (S01): Transcribed Q4. Complexity comparatives complete.",
    "[EVAL] Alexander Wright (S01): Evaluating Q4. Score=8.5/10",
    "[SYSTEM] Alexander Wright grading completed: 43.0/50.0.",
    "[OCR] Beatrice Vance (S02): Sheet segment parsed.",
    "[OCR] Beatrice Vance (S02): Transcribed Q1 stack structure correct.",
    "[EVAL] Beatrice Vance (S02): Evaluating Q1. Score=7.5/10",
    "[OCR] Beatrice Vance (S02): Transcribed Q2 Dijkstra weights correct.",
    "[EVAL] Beatrice Vance (S02): Evaluating Q2. Score=13.0/15",
    "[OCR] Beatrice Vance (S02): Transcribed Q3. Loop missing fast boundary.",
    "[EVAL] Beatrice Vance (S02): Evaluating Q3. Score=10.0/15",
    "[OCR] Beatrice Vance (S02): Transcribed Q4 Quick/Merge sort correct.",
    "[EVAL] Beatrice Vance (S02): Evaluating Q4. Score=9.0/10",
    "[SYSTEM] Beatrice Vance grading completed: 39.5/50.0.",
    "[OCR] Christopher Nolan (S03): Script segmented.",
    "[EVAL] Christopher Nolan (S03): Evaluating Q1. Score=8.0/10",
    "[EVAL] Christopher Nolan (S03): Evaluating Q2. Score=9.0/15",
    "[EVAL] Christopher Nolan (S03): Evaluating Q3. Score=11.5/15",
    "[EVAL] Christopher Nolan (S03): Evaluating Q4. Score=7.0/10",
    "[SYSTEM] Christopher Nolan grading completed: 35.5/50.0.",
    "[OCR] Diana Prince (S04): Script segmented.",
    "[EVAL] Diana Prince (S04): Evaluating Q1. Score=9.5/10",
    "[EVAL] Diana Prince (S04): Evaluating Q2. Score=14.5/15",
    "[EVAL] Diana Prince (S04): Evaluating Q3. Score=13.5/15",
    "[EVAL] Diana Prince (S04): Evaluating Q4. Score=9.5/10",
    "[SYSTEM] Diana Prince grading completed: 47.0/50.0.",
    "[SYSTEM] Processing remaining student scripts (S05-S10)...",
    "[EVAL] S05 compiled score: 39.0/50.0",
    "[EVAL] S06 compiled score: 44.5/50.0",
    "[EVAL] S07 compiled score: 37.0/50.0",
    "[EVAL] S08 compiled score: 41.5/50.0",
    "[EVAL] S09 compiled score: 38.5/50.0",
    "[EVAL] S10 compiled score: 45.0/50.0",
    "[SYSTEM] All student evaluations processed.",
    "[SYSTEM] Marks Matrix constructed.",
    "[SUCCESS] AI Pipeline run finished."
  ];

  useEffect(() => {
    if (!currentEval) return;

    let stepTimer;
    let logTimer;
    let logIndex = 0;

    // Increment active step over time
    const runSteps = (index) => {
      if (index < pipelineSteps.length) {
        setActiveStep(index);
        stepTimer = setTimeout(() => {
          runSteps(index + 1);
        }, 1800);
      } else {
        setActiveStep(pipelineSteps.length);
      }
    };

    // Print logs line-by-line
    const runLogs = () => {
      if (logIndex < mockLogs.length) {
        setLogs(prev => [...prev, mockLogs[logIndex]]);
        logIndex++;
        
        // Vary delay slightly for a natural feel
        const delay = logIndex % 3 === 0 ? 500 : 250;
        logTimer = setTimeout(runLogs, delay);
      }
    };

    runSteps(0);
    runLogs();

    return () => {
      clearTimeout(stepTimer);
      clearTimeout(logTimer);
    };
  }, [currentEval]);

  // Scroll logs container to bottom automatically
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  if (!currentEval) {
    return <div className="text-center py-12 text-slate-400">Evaluation not found.</div>;
  }

  const isCompleted = activeStep === pipelineSteps.length;

  const handleFinish = () => {
    // Generate scores database updates
    runSimulatedEvaluation(evalId);
    navigate(`/faculty/results/${evalId}`);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex bg-purple-600/10 border border-purple-500/30 p-3 rounded-2xl mb-2 animate-bounce">
          <Brain className="w-8 h-8 text-purple-400" />
        </div>
        <h1 className="text-2xl font-bold text-white tracking-tight">AI Evaluation Engine Running</h1>
        <p className="text-sm text-slate-400">
          Grading: <strong className="text-slate-200">{currentEval.title}</strong> • Class: <strong className="text-slate-200">{currentEval.class}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Side: Pipeline Steps */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-5">
          <h3 className="font-bold text-white text-sm border-b border-slate-800/60 pb-3">Evaluation Pipeline</h3>

          <div className="space-y-4">
            {pipelineSteps.map((step, idx) => {
              const isDone = idx < activeStep;
              const isActive = idx === activeStep;

              return (
                <div key={idx} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="shrink-0 mt-0.5">
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-500/10" />
                      ) : isActive ? (
                        <Loader2 className="w-5 h-5 text-purple-400 animate-spin" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-700" />
                      )}
                    </div>
                    {idx < pipelineSteps.length - 1 && (
                      <div className={`w-0.5 h-8 mt-1 rounded-full ${idx < activeStep ? 'bg-emerald-500/40' : 'bg-slate-800'}`}></div>
                    )}
                  </div>
                  <div>
                    <h4 className={`text-xs font-semibold ${isActive ? 'text-purple-400' : isDone ? 'text-slate-350 font-medium' : 'text-slate-500'}`}>
                      {step.label}
                    </h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Log terminal */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col h-[400px]">
          <div className="flex items-center gap-2 border-b border-slate-800/60 pb-3 mb-4">
            <Terminal className="w-4 h-4 text-purple-400" />
            <h3 className="font-bold text-white text-sm">Processing Console Logs</h3>
          </div>

          <div className="flex-1 bg-slate-950/80 border border-slate-850 rounded-xl p-4 font-mono text-[10px] leading-relaxed overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-purple-950">
            {logs.map((log, idx) => {
              let textClass = 'text-slate-400';
              if (log.startsWith('[SYSTEM]')) textClass = 'text-purple-400 font-semibold';
              if (log.startsWith('[SUCCESS]')) textClass = 'text-emerald-400 font-bold';
              if (log.startsWith('[EVAL]')) textClass = 'text-blue-400';
              if (log.startsWith('[LOAD]')) textClass = 'text-amber-400';

              return (
                <div key={idx} className={textClass}>
                  {log}
                </div>
              );
            })}
            <div ref={logEndRef} />
          </div>
        </div>

      </div>

      {/* Completion Redirect */}
      {isCompleted && (
        <div className="flex flex-col items-center justify-center p-4 bg-emerald-500/5 border border-emerald-500/25 rounded-2xl gap-3 animate-fade-in text-center">
          <span className="text-xs font-semibold text-emerald-400">All scripts processed successfully! Grades calculated and saved.</span>
          <button
            onClick={handleFinish}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/10 transition flex items-center gap-1.5"
          >
            <span>Proceed to Results</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
