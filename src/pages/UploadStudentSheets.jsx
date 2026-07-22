import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  UploadCloud, 
  FileText, 
  Trash2, 
  Play, 
  CheckCircle,
  FileCheck,
  Users,
  Loader2
} from 'lucide-react';

export default function UploadStudentSheets() {
  const { evalId } = useParams();
  const navigate = useNavigate();
  const { evaluations, updateEvaluationStatus } = useEval();

  const currentEval = evaluations.find(e => e.id === evalId);

  // Seeded list of student files to simulate bulk upload
  const [studentFiles, setStudentFiles] = useState([
    { name: 'Alexander_Wright_CS-201_Midterm.pdf', size: '1.2MB', status: 'Uploaded' },
    { name: 'Beatrice_Vance_CS-201_Midterm.pdf', size: '1.4MB', status: 'Uploaded' },
    { name: 'Christopher_Nolan_CS-201_Midterm.pdf', size: '1.1MB', status: 'Uploaded' },
    { name: 'Diana_Prince_CS-201_Midterm.pdf', size: '1.5MB', status: 'Uploaded' },
    { name: 'Ethan_Hunt_CS-201_Midterm.pdf', size: '1.3MB', status: 'Uploaded' },
    { name: 'Fiona_Gallagher_CS-201_Midterm.pdf', size: '1.2MB', status: 'Uploaded' }
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newFileProgress, setNewFileProgress] = useState(0);
  const [newFileName, setNewFileName] = useState('');

  if (!currentEval) {
    return <div className="text-center py-12 text-slate-400">Evaluation not found.</div>;
  }

  const handleBulkUpload = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      // Simulate adding the first file in progress, and append the rest as Uploaded
      setIsAdding(true);
      setNewFileName(files[0].name);
      setNewFileProgress(0);

      const interval = setInterval(() => {
        setNewFileProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsAdding(false);
            
            // Add all files
            const mapped = files.map((f, i) => ({
              name: f.name,
              size: `${(f.size / 1024 / 1024).toFixed(1)}MB`,
              status: 'Uploaded'
            }));
            setStudentFiles(prevFiles => [...prevFiles, ...mapped]);
            return 100;
          }
          return prev + 25;
        });
      }, 150);
    }
  };

  const handleRemoveFile = (index) => {
    setStudentFiles(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleStartGrading = () => {
    // Change status to Processing
    updateEvaluationStatus(evalId, 'Processing');
    navigate(`/faculty/processing/${evalId}`);
  };

  return (
    <div className="space-y-6">
      {/* Back link */}
      <div>
        <Link 
          to={`/faculty/rubric/${evalId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Rubrics Review</span>
        </Link>
      </div>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Upload Student Answer Sheets</h1>
        <p className="text-sm text-slate-400">
          Upload handwritten script sheets in bulk. EvalAI matches each script to student accounts using name/ID headers automatically.
        </p>
      </div>

      {/* Bulk Upload Dropzone */}
      <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
        <label className="border-2 border-dashed border-slate-800 hover:border-purple-500/50 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition bg-slate-950/20 group">
          <UploadCloud className="w-12 h-12 text-slate-500 group-hover:text-purple-400 mb-4 transition" />
          <span className="font-semibold text-sm text-slate-350">Drag & Drop Student Scripts</span>
          <span className="text-xs text-slate-500 mt-1.5">Upload PDFs/ZIPs of scanned pages. Matches automatically.</span>
          <input 
            type="file" 
            multiple 
            accept=".pdf,.png,.jpg,.jpeg,.zip" 
            onChange={handleBulkUpload} 
            className="hidden" 
          />
        </label>

        {isAdding && (
          <div className="mt-4 p-4 bg-slate-950 border border-slate-850 rounded-xl max-w-md mx-auto space-y-2">
            <div className="flex justify-between text-xs text-slate-400 font-semibold">
              <span className="truncate max-w-[80%]">Uploading {newFileName}...</span>
              <span>{newFileProgress}%</span>
            </div>
            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
              <div className="bg-purple-600 h-full transition-all duration-150" style={{ width: `${newFileProgress}%` }}></div>
            </div>
          </div>
        )}
      </div>

      {/* File List Grid */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-400" />
            <h3 className="font-bold text-white text-base">Uploaded Scripts</h3>
            <span className="px-2 py-0.5 text-[10px] font-bold bg-slate-800 text-slate-400 border border-slate-700/50 rounded">
              {studentFiles.length} files
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[350px] overflow-y-auto pr-2">
          {studentFiles.map((file, index) => (
            <div 
              key={index}
              className="p-3.5 rounded-xl bg-slate-950 border border-slate-850 hover:border-slate-800 transition flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="bg-purple-500/10 p-2 rounded-lg border border-purple-500/20 shrink-0">
                  <FileCheck className="w-4 h-4 text-purple-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-350 truncate">{file.name}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{file.size} • <span className="text-emerald-400">Ready</span></p>
                </div>
              </div>

              <button
                onClick={() => handleRemoveFile(index)}
                className="p-1.5 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition opacity-0 group-hover:opacity-100"
                title="Remove File"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}

          {studentFiles.length === 0 && (
            <div className="col-span-2 text-center py-8 text-slate-550 text-xs italic">
              No student script files uploaded yet. Drag files into the box above.
            </div>
          )}
        </div>

        {/* Start grading trigger */}
        {studentFiles.length > 0 && (
          <div className="border-t border-slate-800/60 pt-5 flex justify-end">
            <button
              onClick={handleStartGrading}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center gap-2 group"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Run AI Evaluation Engine</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
