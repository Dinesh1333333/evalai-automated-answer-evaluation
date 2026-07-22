import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  Upload, 
  Sparkles, 
  ChevronRight, 
  CheckCircle,
  FileCheck,
  Brain,
  HelpCircle,
  Loader2
} from 'lucide-react';

export default function AnswerKeySelection() {
  const { evalId } = useParams();
  const navigate = useNavigate();
  const { evaluations } = useEval();

  const currentEval = evaluations.find(e => e.id === evalId);

  const [mode, setMode] = useState(null); // 'upload' | 'ai'
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  
  // AI generation states
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiAnswers, setAiAnswers] = useState([]);

  if (!currentEval) {
    return <div className="text-center py-12 text-slate-400">Evaluation not found.</div>;
  }

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      setIsUploading(true);
      setUploadProgress(0);

      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            return 100;
          }
          return prev + 20;
        });
      }, 150);
    }
  };

  const handleGenerateAI = () => {
    setIsGenerating(true);
    setAiAnswers([]);
    
    // Simulate multi-stage AI reasoning steps
    setTimeout(() => {
      setAiAnswers(currentEval.questions.map(q => ({
        id: q.id,
        text: q.expectedAnswer || 'Expected answers will include core terminology and proper definitions.'
      })));
      setIsGenerating(false);
    }, 2000);
  };

  const handleContinue = () => {
    navigate(`/faculty/rubric/${evalId}`);
  };

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div>
        <Link 
          to={`/faculty/upload-paper/${evalId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Upload Question Paper</span>
        </Link>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Answer Key Selection</h1>
        <p className="text-sm text-slate-400">
          Provide the reference criteria the AI will use to evaluate student scripts. Choose to upload a reference key or generate expected answers.
        </p>
      </div>

      {/* Choice grid */}
      <div className="grid md:grid-cols-2 gap-6">
        
        {/* Choice A: Upload */}
        <button
          onClick={() => { setMode('upload'); setAiAnswers([]); }}
          className={`p-6 rounded-2xl border text-left transition flex flex-col items-start ${
            mode === 'upload'
              ? 'bg-purple-600/10 border-purple-500 shadow-xl'
              : 'bg-slate-900/30 border-slate-800 hover:border-slate-750'
          }`}
        >
          <div className={`p-3 rounded-xl mb-4 ${mode === 'upload' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
            <Upload className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-base">Mode A: Upload Answer Key</h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Provide your official answer key (PDF, DOCX, or text files). The AI will extract guidelines and model answers.
          </p>
        </button>

        {/* Choice B: AI Generate */}
        <button
          onClick={() => { setMode('ai'); setFile(null); }}
          className={`p-6 rounded-2xl border text-left transition flex flex-col items-start ${
            mode === 'ai'
              ? 'bg-purple-600/10 border-purple-500 shadow-xl'
              : 'bg-slate-900/30 border-slate-800 hover:border-slate-750'
          }`}
        >
          <div className={`p-3 rounded-xl mb-4 ${mode === 'ai' ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-white text-base">Mode B: AI-Generated Answers</h3>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            Let the AI generate expected answers and key concepts for each question. Perfect for fast rubric draft creation.
          </p>
        </button>

      </div>

      {/* Dynamic forms based on selection */}
      {mode === 'upload' && (
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-4">
          <h3 className="font-bold text-white text-sm">Upload Reference Answer Key</h3>
          
          {!file && !isUploading ? (
            <label className="border-2 border-dashed border-slate-850 hover:border-purple-500/40 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer transition bg-slate-950/10">
              <Upload className="w-8 h-8 text-slate-500 mb-3" />
              <span className="font-semibold text-xs text-slate-350">Choose Answer Key File</span>
              <span className="text-[10px] text-slate-500 mt-1">PDF, DOCX or TXT</span>
              <input type="file" onChange={handleFileUpload} className="hidden" />
            </label>
          ) : (
            <div className="space-y-4 max-w-sm">
              <div className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-850 rounded-xl">
                <FileCheck className="w-5 h-5 text-purple-400" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white truncate">{file?.name || 'answer_key.pdf'}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Ready to parse</p>
                </div>
              </div>

              {isUploading ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                    <span>Extracting guidelines...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-purple-600 h-full transition-all duration-150" style={{ width: `${uploadProgress}%` }}></div>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-emerald-400 font-medium flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" />
                  <span>Answer key guidelines parsed and integrated!</span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {mode === 'ai' && (
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-sm">AI Expected Answers Draft</h3>
            {aiAnswers.length === 0 && !isGenerating && (
              <button
                onClick={handleGenerateAI}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow transition flex items-center gap-1.5"
              >
                <Brain className="w-3.5 h-3.5" />
                <span>Generate Expected Answers</span>
              </button>
            )}
          </div>

          {isGenerating && (
            <div className="py-12 flex flex-col items-center justify-center text-center gap-3">
              <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
              <p className="text-xs text-slate-400">Drafting answers and key concept matrices...</p>
            </div>
          )}

          {aiAnswers.length > 0 && (
            <div className="space-y-4">
              {aiAnswers.map((answer, index) => {
                const questionText = currentEval.questions[index]?.text || `Question ${index+1}`;
                return (
                  <div key={answer.id} className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-2">
                    <span className="text-[10px] font-bold text-purple-400 uppercase tracking-widest">{answer.id} — Expected Criteria</span>
                    <p className="text-xs text-slate-350 italic">"{questionText}"</p>
                    <textarea
                      value={answer.text}
                      rows={3}
                      onChange={(e) => {
                        setAiAnswers(prev => prev.map((item, idx) => 
                          idx === index ? { ...item, text: e.target.value } : item
                        ));
                      }}
                      className="w-full mt-1.5 p-3 rounded-lg bg-slate-900 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-300 text-xs transition"
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Continue button */}
      {((mode === 'upload' && file && !isUploading) || (mode === 'ai' && aiAnswers.length > 0)) && (
        <div className="flex justify-end pt-2">
          <button
            onClick={handleContinue}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center gap-1 group"
          >
            <span>Proceed to AI Rubrics Review</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </button>
        </div>
      )}
    </div>
  );
}
