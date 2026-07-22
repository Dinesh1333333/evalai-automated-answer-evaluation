import React, { useState } from 'react';
import { useEval } from '../context/EvalContext';
import { 
  Download, 
  FileCheck, 
  FileSpreadsheet, 
  FileText, 
  Check, 
  FolderArchive,
  Info,
  Loader2
} from 'lucide-react';

export default function DownloadCenter() {
  const { evaluations } = useEval();
  const [downloadingId, setDownloadingId] = useState(null); // reportId
  const [toastMessage, setToastMessage] = useState('');

  const completedEvals = evaluations.filter(e => e.status === 'Completed');

  const reportItems = [
    {
      id: 'rep_1',
      title: 'Class Grading Summary & Metrics Report',
      description: 'Comprehensive overview of average grades, pass rates, and grade bracket counts across all courses.',
      type: 'PDF Report',
      format: 'PDF',
      size: '2.4 MB',
      icon: FileText,
      color: 'text-red-400'
    },
    {
      id: 'rep_2',
      title: 'Student Transcripts Archive',
      description: 'Bundled ZIP file containing OCR handwritten script transcripts and individual score feedback logs for all evaluated students.',
      type: 'ZIP Bundle',
      format: 'ZIP',
      size: '14.8 MB',
      icon: FolderArchive,
      color: 'text-purple-400'
    },
    {
      id: 'rep_3',
      title: 'Active Master Evaluations Grade Sheets',
      description: 'Consolidated marks matrix spreadsheets containing all question-by-question scoring grids.',
      type: 'CSV Spreadsheet',
      format: 'CSV',
      size: '850 KB',
      icon: FileSpreadsheet,
      color: 'text-emerald-400'
    }
  ];

  // Dynamically add reports for each completed evaluation
  completedEvals.forEach(ev => {
    reportItems.push({
      id: `rep_${ev.id}`,
      title: `${ev.title} - Detailed Evaluation Report`,
      description: `Includes question difficulty charts, section averages, and the complete marks matrix sheets for ${ev.class} (Sec ${ev.section}).`,
      type: 'PDF Analysis',
      format: 'PDF',
      size: '3.1 MB',
      icon: FileCheck,
      color: 'text-blue-400'
    });
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleDownload = (item) => {
    setDownloadingId(item.id);
    showToast(`Compiling data for ${item.title}...`);

    setTimeout(() => {
      setDownloadingId(null);
      
      // Trigger simple mock download
      const element = document.createElement("a");
      const file = new Blob([
        `EvalAI Mock Export Data\n` +
        `Title: ${item.title}\n` +
        `Generated At: ${new Date().toISOString()}\n` +
        `Size: ${item.size}\n` +
        `Description: ${item.description}\n`
      ], { type: 'text/plain;charset=utf-8;' });
      element.href = URL.createObjectURL(file);
      element.download = `${item.title.replace(/\s+/g, '_')}.${item.format.toLowerCase()}`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      showToast(`Successfully downloaded: ${item.title}!`);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 p-4 bg-purple-950/95 border border-purple-500/30 text-xs font-semibold text-purple-200 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-purple-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Faculty Download Center</h1>
        <p className="text-sm text-slate-400">Export course summary metrics, transcribed script archives, and completed matrices.</p>
      </div>

      {/* Warning/info bar */}
      <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/80 flex items-start gap-3 text-xs text-slate-400">
        <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
        <p className="leading-normal">
          All file packaging and zip compression happens directly in the browser using pre-compiled client datasets. Reports for newly evaluated exams are instantly updated below.
        </p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reportItems.map((item) => {
          const Icon = item.icon;
          const isDownloading = downloadingId === item.id;

          return (
            <div 
              key={item.id}
              className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm hover:border-slate-700/60 transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex justify-between items-start gap-2">
                  <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 bg-slate-950 text-slate-400 border border-slate-850 rounded">
                    {item.type}
                  </span>
                  <span className="text-[10px] text-slate-500">{item.size}</span>
                </div>
                <h4 className="font-semibold text-white text-sm leading-snug">{item.title}</h4>
                <p className="text-xs text-slate-400 leading-normal">{item.description}</p>
              </div>

              <button
                onClick={() => handleDownload(item)}
                disabled={isDownloading}
                className="w-full py-2.5 rounded-xl text-xs font-semibold bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-200 transition flex items-center justify-center gap-1.5 cursor-pointer disabled:bg-slate-900 disabled:text-slate-500 disabled:cursor-not-allowed"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 text-purple-400 animate-spin" />
                    <span>Compiling...</span>
                  </>
                ) : (
                  <>
                    <Download className={`w-3.5 h-3.5 ${item.color}`} />
                    <span>Download {item.format} File</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
