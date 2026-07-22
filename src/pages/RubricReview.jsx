import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  Sparkles, 
  Check, 
  AlertTriangle, 
  Plus, 
  X,
  Sliders,
  ChevronRight,
  Info
} from 'lucide-react';

export default function RubricReview() {
  const { evalId } = useParams();
  const navigate = useNavigate();
  const { evaluations, updateEvaluationQuestions } = useEval();

  const currentEval = evaluations.find(e => e.id === evalId);

  // Load evaluation questions into state
  const [questions, setQuestions] = useState([]);
  const [newConceptInputs, setNewConceptInputs] = useState({}); // qId -> string

  useEffect(() => {
    if (currentEval) {
      setQuestions(currentEval.questions.map(q => ({
        ...q,
        // Ensure default weights if not set
        rubricWeights: q.rubricWeights || { correctness: 40, conceptCoverage: 30, completeness: 20, relevance: 10 },
        keyConcepts: q.keyConcepts || ['Key Term 1', 'Key Term 2']
      })));
    }
  }, [currentEval]);

  if (!currentEval) {
    return <div className="text-center py-12 text-slate-400">Evaluation not found.</div>;
  }

  // Handle weight slider changes
  const handleWeightChange = (qIndex, dimension, value) => {
    setQuestions(prev => prev.map((q, idx) => {
      if (idx === qIndex) {
        const updatedWeights = { ...q.rubricWeights, [dimension]: parseInt(value) || 0 };
        return { ...q, rubricWeights: updatedWeights };
      }
      return q;
    }));
  };

  // Add concept keyword
  const handleAddConcept = (qIndex, qId) => {
    const concept = newConceptInputs[qId]?.trim();
    if (!concept) return;

    setQuestions(prev => prev.map((q, idx) => {
      if (idx === qIndex) {
        return { ...q, keyConcepts: [...q.keyConcepts, concept] };
      }
      return q;
    }));

    setNewConceptInputs(prev => ({ ...prev, [qId]: '' }));
  };

  // Delete concept keyword
  const handleDeleteConcept = (qIndex, conceptIndex) => {
    setQuestions(prev => prev.map((q, idx) => {
      if (idx === qIndex) {
        return { 
          ...q, 
          keyConcepts: q.keyConcepts.filter((_, cIdx) => cIdx !== conceptIndex) 
        };
      }
      return q;
    }));
  };

  // Validate that weights for each question sum to 100
  const getQuestionWeightSum = (weights) => {
    return (weights.correctness || 0) + (weights.conceptCoverage || 0) + (weights.completeness || 0) + (weights.relevance || 0);
  };

  const isFormValid = () => {
    return questions.every(q => getQuestionWeightSum(q.rubricWeights) === 100);
  };

  const handleApprove = () => {
    if (!isFormValid()) return;

    updateEvaluationQuestions(evalId, questions);
    navigate(`/faculty/upload-answers/${evalId}`);
  };

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div>
        <Link 
          to={`/faculty/answer-key/${evalId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Answer Key Selection</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            <span>AI-Generated Rubric Review</span>
          </h1>
          <p className="text-sm text-slate-400">
            Customize scoring parameters. Adjust weights and scan keywords for each question. Must total 100%.
          </p>
        </div>
      </div>

      {/* Questions list */}
      <div className="space-y-6">
        {questions.map((q, qIndex) => {
          const weightSum = getQuestionWeightSum(q.rubricWeights);
          const isSumCorrect = weightSum === 100;

          return (
            <div 
              key={q.id}
              className={`p-6 rounded-2xl bg-slate-900/40 border backdrop-blur-sm space-y-6 transition ${
                isSumCorrect ? 'border-slate-800/80' : 'border-red-500/50 shadow-lg shadow-red-500/5'
              }`}
            >
              {/* Question overview */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-slate-800/60 pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">{q.id} — {q.section}</span>
                  <h4 className="font-semibold text-white text-sm">{q.text}</h4>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Maximum Marks</span>
                  <span className="text-lg font-bold text-white block">{q.maxMarks}</span>
                </div>
              </div>

              {/* Rubric Weights section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Sliders */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-350">
                    <Sliders className="w-4 h-4 text-purple-400" />
                    <span>Grading Criteria Distribution</span>
                  </div>

                  <div className="space-y-3.5">
                    {/* Correctness */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Correctness (Accuracy of answer)</span>
                        <span className="font-bold text-slate-200">{q.rubricWeights.correctness}%</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={q.rubricWeights.correctness} 
                        onChange={(e) => handleWeightChange(qIndex, 'correctness', e.target.value)}
                        className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                      />
                    </div>

                    {/* Concept Coverage */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Concept Coverage (Target keywords present)</span>
                        <span className="font-bold text-slate-200">{q.rubricWeights.conceptCoverage}%</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={q.rubricWeights.conceptCoverage} 
                        onChange={(e) => handleWeightChange(qIndex, 'conceptCoverage', e.target.value)}
                        className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                      />
                    </div>

                    {/* Completeness */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Completeness (Step-by-step detail)</span>
                        <span className="font-bold text-slate-200">{q.rubricWeights.completeness}%</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={q.rubricWeights.completeness} 
                        onChange={(e) => handleWeightChange(qIndex, 'completeness', e.target.value)}
                        className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                      />
                    </div>

                    {/* Relevance */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>Relevance (Lack of redundancy)</span>
                        <span className="font-bold text-slate-200">{q.rubricWeights.relevance}%</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={q.rubricWeights.relevance} 
                        onChange={(e) => handleWeightChange(qIndex, 'relevance', e.target.value)}
                        className="w-full h-1.5 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
                      />
                    </div>
                  </div>

                  {/* Weight verification message */}
                  <div className="pt-2 flex items-center justify-between text-xs">
                    <span className="text-slate-400">Total Distribution Weight:</span>
                    <span className={`font-bold flex items-center gap-1 ${isSumCorrect ? 'text-emerald-400' : 'text-red-400'}`}>
                      {!isSumCorrect && <AlertTriangle className="w-3.5 h-3.5" />}
                      {weightSum}% (Target: 100%)
                    </span>
                  </div>
                </div>

                {/* Key Concepts Tags Editor */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-350 block">Keywords & Core Concepts Scanned</span>
                    <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1">
                      <Info className="w-3 h-3 text-purple-400" /> Scanned in OCR
                    </span>
                  </div>

                  {/* Concept list */}
                  <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-slate-950 border border-slate-850 min-h-[90px]">
                    {q.keyConcepts.map((concept, cIdx) => (
                      <span 
                        key={cIdx}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs bg-slate-900 border border-slate-805 text-slate-300 rounded-lg font-medium"
                      >
                        <span>{concept}</span>
                        <button 
                          onClick={() => handleDeleteConcept(qIndex, cIdx)}
                          className="text-slate-500 hover:text-red-400 transition"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                    {q.keyConcepts.length === 0 && (
                      <span className="text-[11px] text-slate-600 italic">No concept filters set. Add a keyword below.</span>
                    )}
                  </div>

                  {/* Add concept input */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add keyword e.g. recursion"
                      value={newConceptInputs[q.id] || ''}
                      onChange={(e) => setNewConceptInputs(prev => ({ ...prev, [q.id]: e.target.value }))}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddConcept(qIndex, q.id);
                        }
                      }}
                      className="flex-1 px-3 py-2 rounded-lg bg-slate-950 border border-slate-850 focus:border-purple-500 focus:outline-none text-slate-300 text-xs transition"
                    />
                    <button
                      onClick={() => handleAddConcept(qIndex, q.id)}
                      className="px-3 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* Warning message if sum is invalid */}
      {!isFormValid() && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-400 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4" />
          <span>All question grading criteria distributions must sum to exactly 100% to proceed.</span>
        </div>
      )}

      {/* Save Action */}
      <div className="flex justify-end pt-2">
        <button
          onClick={handleApprove}
          disabled={!isFormValid()}
          className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-1.5 shadow-lg ${
            isFormValid()
              ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/15 cursor-pointer'
              : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700/30'
          }`}
        >
          <Check className="w-4 h-4" />
          <span>Approve & Upload Student Sheets</span>
        </button>
      </div>
    </div>
  );
}
