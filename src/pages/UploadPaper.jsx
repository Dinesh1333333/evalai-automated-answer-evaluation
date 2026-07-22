import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  UploadCloud, 
  FileText, 
  CheckCircle, 
  Edit3, 
  Trash2, 
  Plus, 
  ChevronRight,
  Brain,
  Loader2
} from 'lucide-react';

export default function UploadPaper() {
  const { evalId } = useParams();
  const navigate = useNavigate();
  const { evaluations, updateEvaluationQuestions } = useEval();
  
  const currentEval = evaluations.find(e => e.id === evalId);

  // Upload and parsing states
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [parsingStep, setParsingStep] = useState(0); // 0: inactive, 1: layout, 2: OCR, 3: completed
  
  // Extracted questions editor state
  const [questions, setQuestions] = useState([
    { id: 'Q1', section: 'Section A - Core Concepts', text: 'Explain the difference between a stack and a queue. Give one real-world application of each.', maxMarks: 10 },
    { id: 'Q2', section: 'Section A - Core Concepts', text: 'Describe the steps of Dijkstra\'s algorithm for finding the shortest path in a graph.', maxMarks: 15 },
    { id: 'Q3', section: 'Section B - Code & Applications', text: 'Implement a function to detect a cycle in a singly linked list in O(N) time and O(1) space.', maxMarks: 15 },
    { id: 'Q4', section: 'Section B - Code & Applications', text: 'Compare Quick Sort and Merge Sort in terms of average/worst case time complexity, space complexity, and stability.', maxMarks: 10 }
  ]);

  if (!currentEval) {
    return <div className="text-center py-12 text-slate-400">Evaluation not found.</div>;
  }

  // Simulate file upload progress
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      startPipeline();
    }
  };

  const startPipeline = () => {
    setIsUploading(true);
    setUploadProgress(10);
    setParsingStep(0);

    // Increment upload progress
    const uploadInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          startParsing();
          return 100;
        }
        return prev + 15;
      });
    }, 200);
  };

  const startParsing = () => {
    setParsingStep(1); // "Detecting Layout..."
    setTimeout(() => {
      setParsingStep(2); // "Performing OCR..."
      setTimeout(() => {
        setParsingStep(3); // "Completed!"
        setIsUploading(false);
      }, 1500);
    }, 1500);
  };

  const handleEditQuestion = (index, field, value) => {
    setQuestions(prev => prev.map((q, idx) => {
      if (idx === index) {
        return { ...q, [field]: value };
      }
      return q;
    }));
  };

  const handleAddQuestion = () => {
    setQuestions(prev => [
      ...prev,
      {
        id: `Q${prev.length + 1}`,
        section: 'Section A - Core Concepts',
        text: 'New Question text here...',
        maxMarks: 10
      }
    ]);
  };

  const handleDeleteQuestion = (index) => {
    setQuestions(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleApprove = () => {
    // Fill expectedAnswer and default rubrics for E01-styled objects if not already present
    const finalQuestions = questions.map(q => {
      // Find matches in existing E01 static data to fill standard fields
      return {
        ...q,
        expectedAnswer: q.expectedAnswer || 'A stack is LIFO, queue is FIFO. Stack real-world: undo. Queue real-world: printers.',
        keyConcepts: q.keyConcepts || ['LIFO vs FIFO', 'Stack push/pop', 'Queue enqueue/dequeue', 'Applications'],
        rubricWeights: q.rubricWeights || { correctness: 40, conceptCoverage: 30, completeness: 20, relevance: 10 }
      };
    });

    updateEvaluationQuestions(evalId, finalQuestions);
    navigate(`/faculty/answer-key/${evalId}`);
  };

  return (
    <div className="space-y-6">
      {/* Back link */}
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
        <h1 className="text-2xl font-bold text-white tracking-tight">Upload Question Paper</h1>
        <p className="text-sm text-slate-400">
          Upload the PDF or Image of the examination paper. EvalAI\'s OCR will detect questions, sections, and point weightage.
        </p>
      </div>

      {/* Upload Box / Progress Panel */}
      <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
        {!file && !isUploading ? (
          <label className="border-2 border-dashed border-slate-800 hover:border-purple-500/50 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition bg-slate-950/20 group">
            <UploadCloud className="w-12 h-12 text-slate-500 group-hover:text-purple-400 mb-4 transition" />
            <span className="font-semibold text-sm text-slate-350">Drag & Drop Question Paper</span>
            <span className="text-xs text-slate-500 mt-1.5">PDF, PNG, JPG up to 15MB</span>
            <input 
              type="file" 
              accept=".pdf,.png,.jpg,.jpeg" 
              onChange={handleFileChange} 
              className="hidden" 
            />
          </label>
        ) : (
          <div className="space-y-6 max-w-md mx-auto py-4">
            <div className="flex items-center gap-4">
              <div className="bg-purple-600/10 p-3 rounded-xl border border-purple-500/20">
                <FileText className="w-6 h-6 text-purple-400" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-white text-sm truncate">{file?.name || 'question_paper.pdf'}</h4>
                <p className="text-xs text-slate-500 mt-0.5">{(file?.size / 1024 / 1024).toFixed(2) || '1.2'} MB</p>
              </div>
            </div>

            {/* Upload Progress */}
            {uploadProgress < 100 && (
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-400">
                  <span>Uploading file...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-900">
                  <div className="bg-purple-600 h-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                </div>
              </div>
            )}

            {/* AI Parsing status log */}
            {uploadProgress === 100 && (
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-350 uppercase tracking-widest">
                  <Brain className="w-4 h-4 text-purple-400 animate-pulse" />
                  <span>AI Structural Layout Analysis</span>
                </div>

                <ul className="text-xs space-y-2 text-slate-400">
                  <li className="flex items-center gap-2">
                    {parsingStep >= 1 ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                    )}
                    <span className={parsingStep >= 1 ? 'text-slate-300 font-medium' : ''}>Scanning bounding margins and tables...</span>
                  </li>
                  <li className="flex items-center gap-2">
                    {parsingStep >= 2 ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : parsingStep === 1 ? (
                      <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-800"></div>
                    )}
                    <span className={parsingStep >= 2 ? 'text-slate-300 font-medium' : 'text-slate-600'}>Executing semantic OCR transcription...</span>
                  </li>
                  <li className="flex items-center gap-2">
                    {parsingStep >= 3 ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : parsingStep === 2 ? (
                      <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-800"></div>
                    )}
                    <span className={parsingStep >= 3 ? 'text-slate-300 font-medium' : 'text-slate-600'}>Mapping question weights and divisions...</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Extracted Questions Review (Visible when parsing completed or mock pre-loaded) */}
      {(!isUploading && file || parsingStep === 3) && (
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
            <div>
              <h3 className="font-bold text-white text-base">Verify Extracted Questions</h3>
              <p className="text-xs text-slate-400 mt-0.5">Edit texts, groupings, or maximum marks below before proceeding.</p>
            </div>
            <button
              onClick={handleAddQuestion}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600/10 border border-purple-500/30 text-purple-400 hover:bg-purple-600/20 transition flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Question</span>
            </button>
          </div>

          <div className="space-y-4">
            {questions.map((q, index) => (
              <div 
                key={q.id}
                className="p-4 rounded-xl bg-slate-950 border border-slate-850 space-y-3 hover:border-slate-800 transition"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="md:col-span-1">
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Division / Section</label>
                    <input
                      type="text"
                      value={q.section}
                      onChange={(e) => handleEditQuestion(index, 'section', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-300 text-xs transition"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Question Script Text</label>
                    <textarea
                      value={q.text}
                      rows={2}
                      onChange={(e) => handleEditQuestion(index, 'text', e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-300 text-xs transition"
                    />
                  </div>

                  <div className="flex md:col-span-1 gap-2 items-end">
                    <div className="flex-1">
                      <label className="block text-[10px] font-semibold text-slate-500 uppercase tracking-widest mb-1.5">Max Marks</label>
                      <input
                        type="number"
                        value={q.maxMarks}
                        onChange={(e) => handleEditQuestion(index, 'maxMarks', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-300 text-xs transition"
                      />
                    </div>
                    <button
                      onClick={() => handleDeleteQuestion(index)}
                      className="p-2.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition mb-0.5"
                      title="Remove Question"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800/60 pt-5 flex justify-end">
            <button
              onClick={handleApprove}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center gap-1 group"
            >
              <span>Approve & Selection Mode</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
