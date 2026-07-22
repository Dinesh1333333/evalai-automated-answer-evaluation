import React, { useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { ArrowLeft, Download, FileText, Check, Layers, Image as ImageIcon } from 'lucide-react';

export default function StudentTranscript() {
  const { evalId } = useParams();
  const location = useLocation();
  const { currentUser, evaluations, studentResults } = useEval();

  const queryParams = new URLSearchParams(location.search);
  const studentId = queryParams.get('demoUser') || currentUser?.id || 'S01';

  const currentEval = evaluations.find(e => e.id === evalId);
  const studentGrades = studentResults[studentId]?.[evalId];

  const [toastMessage, setToastMessage] = useState('');

  if (!currentEval || !studentGrades) {
    return <div className="text-center py-12 text-slate-400">Evaluation or transcript not found.</div>;
  }

  // Compile transcripts across all questions
  const transcriptText = currentEval.questions.map(q => {
    const qGrade = studentGrades[q.id];
    return `[${q.id} - ${q.section}]\nQuestion: ${q.text}\nScore: ${qGrade?.score}/${q.maxMarks} Marks\nTranscript:\n${qGrade?.transcript || 'No response recorded.'}\n`;
  }).join('\n========================================\n\n');

  const handleDownload = () => {
    setToastMessage('Preparing PDF print document...');
    
    setTimeout(() => {
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        setToastMessage('Pop-up blocked! Please allow pop-ups to print PDF.');
        setTimeout(() => setToastMessage(''), 3000);
        return;
      }

      const questionsHtml = currentEval.questions.map(q => {
        const qGrade = studentGrades[q.id];
        return `
          <div style="margin-bottom: 30px; border-bottom: 1px dashed #cbd5e1; padding-bottom: 25px; position: relative; page-break-inside: avoid;">
            <div style="position: absolute; right: 10px; top: 0; color: #dc2626; border: 2px solid #dc2626; padding: 4px 10px; font-weight: bold; border-radius: 4px; transform: rotate(5deg); font-family: sans-serif; font-size: 14px;">
              Score: ${qGrade?.score || 0}/${q.maxMarks}
            </div>
            <h3 style="margin: 0 0 10px 0; color: #0f172a; font-size: 15px; font-family: sans-serif; font-weight: bold;">
              Question ${q.id} [${q.section}]
            </h3>
            <p style="margin: 0 0 15px 0; font-size: 13px; color: #475569; line-height: 1.5; font-family: sans-serif;">
              <strong>Question Text:</strong> ${q.text}
            </p>
            <div style="font-family: Georgia, serif; font-style: italic; line-height: 1.6; font-size: 15px; color: #1e293b; padding: 15px; border-left: 4px solid #a78bfa; background-color: #f8fafc; border-radius: 4px; margin-bottom: 12px;">
              ${qGrade?.transcript || 'No response recorded.'}
            </div>
            <div style="font-size: 12px; color: #475569; font-family: sans-serif; line-height: 1.5; background-color: #f1f5f9; padding: 10px; border-radius: 4px;">
              <strong>AI Evaluator Feedback:</strong> "${qGrade?.feedback || 'Evaluated successfully.'}"
            </div>
          </div>
        `;
      }).join('');

      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>EvalAI Transcript - ${currentEval.title}</title>
            <style>
              body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #334155; padding: 40px; max-width: 800px; margin: 0 auto; line-height: 1.5; }
              .header { border-bottom: 2px solid #e2e8f0; padding-bottom: 20px; margin-bottom: 30px; }
              .header-title { font-size: 24px; font-weight: bold; color: #0f172a; margin: 0; }
              .meta-grid { display: grid; grid-template-cols: 1fr 1fr; gap: 10px 20px; margin-top: 15px; font-size: 13px; }
              .meta-item { color: #64748b; }
              .meta-item strong { color: #334155; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1 class="header-title">EVALAI AUTOMATED EVALUATION REPORT</h1>
              <div class="meta-grid">
                <div class="meta-item"><strong>Student ID:</strong> ${studentId}</div>
                <div class="meta-item"><strong>Exam Name:</strong> ${currentEval.title}</div>
                <div class="meta-item"><strong>Subject/Class:</strong> ${currentEval.class} (Section ${currentEval.section})</div>
                <div class="meta-item"><strong>Date of Grading:</strong> ${currentEval.date}</div>
              </div>
            </div>
            ${questionsHtml}
            <script>
              window.onload = function() {
                window.print();
                setTimeout(function() { window.close(); }, 500);
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
      setToastMessage('Print document prepared!');
      setTimeout(() => setToastMessage(''), 2000);
    }, 800);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 p-4 bg-purple-950/95 border border-purple-500/30 text-xs font-semibold text-purple-200 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-purple-455" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Back button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link 
          to={`/student/exam/${evalId}?demoUser=${studentId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Exam Results</span>
        </Link>

        <button
          onClick={handleDownload}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center gap-1.5 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Download Transcript PDF</span>
        </button>
      </div>

      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="bg-purple-600/10 border border-purple-500/30 p-2.5 rounded-xl">
            <Layers className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Digital Transcription Viewer</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Handwriting-to-text comparison for student <strong className="text-slate-300">{studentId}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Side-by-side Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Side: Simulated Scanned Sheet */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col h-[520px]">
          <div className="border-b border-slate-800/60 pb-3 mb-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <ImageIcon className="w-4 h-4 text-purple-450" />
              <h3 className="font-bold text-white text-sm">Simulated Answer Script OCR</h3>
            </div>
            <span className="text-[10px] text-slate-500 font-medium">Page 1 of 1 • Red ink annotations overlay</span>
          </div>

          {/* Paper Mockup */}
          <div className="flex-1 bg-amber-50/95 rounded-xl border border-amber-250 p-6 shadow-inner text-slate-850 font-serif leading-loose relative overflow-y-auto min-h-0 select-none">
            {/* Lined paper helper overlay lines */}
            <div className="absolute top-0 bottom-0 left-12 w-0.5 bg-red-400/40"></div>
            
            <div className="pl-8 space-y-8 font-[Caveat,Cursive,Georgia] text-base leading-8 relative" style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}>
              <div className="text-right text-[10px] text-red-500 font-sans border-b border-red-200 pb-1.5 not-italic">
                Evaluator: Sarah Jenkins • CS-201
              </div>

              {currentEval.questions.map((q, idx) => {
                const qGrade = studentGrades[q.id];
                const text = qGrade?.transcript || '...';
                return (
                  <div key={q.id} className="space-y-2 border-b border-dashed border-amber-300/45 pb-4 relative">
                    {/* Teacher Annotation score in red ink */}
                    <div className="absolute right-0 top-0 text-red-600 border-2 border-red-500/85 px-1.5 rounded text-[11px] font-sans font-bold not-italic rotate-12">
                      Score: {qGrade?.score}/{q.maxMarks}
                    </div>

                    <h4 className="font-bold text-xs text-slate-500 uppercase not-italic font-sans tracking-wide">
                      Question {q.id} Answer:
                    </h4>
                    <p className="text-slate-800 pr-12 text-sm leading-7">
                      {text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Digital OCR output */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col h-[520px]">
          <div className="border-b border-slate-800/60 pb-3 mb-4 flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-purple-455" />
            <h3 className="font-bold text-white text-sm">Transcribed Text File</h3>
          </div>

          <div className="flex-1 bg-slate-950 border border-slate-850 rounded-xl p-5 font-mono text-[11px] leading-relaxed text-slate-350 overflow-y-auto min-h-0">
            <pre className="whitespace-pre-wrap">{transcriptText}</pre>
          </div>
        </div>

      </div>
    </div>
  );
}
