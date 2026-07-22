import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  Download, 
  Grid, 
  Search, 
  ArrowUpDown, 
  FileSpreadsheet, 
  FileText, 
  Check,
  Award
} from 'lucide-react';

export default function MarksMatrix() {
  const { evalId } = useParams();
  const { evaluations, getMatrix } = useEval();

  const currentEval = evaluations.find(e => e.id === evalId);
  const rows = getMatrix(evalId);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState('total'); // studentName, total, etc.
  const [sortDirection, setSortDirection] = useState('desc'); // asc, desc
  
  // Toast notifications state
  const [toastMessage, setToastMessage] = useState('');

  if (!currentEval) {
    return <div className="text-center py-12 text-slate-400">Evaluation not found.</div>;
  }

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const uniqueSections = currentEval ? [...new Set(currentEval.questions.map(q => q.section))] : [];

  // Mock download functions
  const handleExport = (format) => {
    showToast(`Generating ${format} export file...`);
    setTimeout(() => {
      // Simulate client-side browser trigger download
      const element = document.createElement("a");
      const csvHeaders = `Student ID,Name,${currentEval.questions.map(q => q.id).join(',')},${uniqueSections.join(',')},Total\n`;
      const csvRows = rows.map(r => {
        const qScores = currentEval.questions.map(q => r[q.id] || 0).join(',');
        const secScores = uniqueSections.map(sec => r[sec] || 0).join(',');
        return `${r.studentId},${r.studentName},${qScores},${secScores},${r.total}`;
      }).join('\n');

      const file = new Blob([csvHeaders + csvRows], { type: 'text/csv;charset=utf-8;' });
      element.href = URL.createObjectURL(file);
      element.download = `${currentEval.title.replace(/\s+/g, '_')}_Marks_Matrix.${format.toLowerCase()}`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      showToast(`Downloaded marks matrix as ${format}!`);
    }, 1200);
  };

  // Filter & Sort rows
  const sortedRows = [...rows]
    .filter(row => 
      row.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      // Handle alphabetic sorting
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 right-4 z-50 p-4 bg-purple-950/95 border border-purple-500/30 text-xs font-semibold text-purple-200 rounded-xl shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-purple-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Back link */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link 
          to={`/faculty/results/${evalId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Results List</span>
        </Link>

        {/* Download Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => handleExport('CSV')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 transition flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => handleExport('XLSX')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 transition flex items-center gap-1.5"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-blue-400" />
            <span>Export Excel</span>
          </button>
          <button
            onClick={() => handleExport('PDF')}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 transition flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-red-400" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <div className="bg-purple-600/10 border border-purple-500/30 p-2.5 rounded-xl">
            <Grid className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Faculty Marks Matrix</h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Grade Spreadsheet view for <strong className="text-slate-300">{currentEval.title}</strong>
            </p>
          </div>
        </div>
      </div>

      {/* Spreadsheet grid */}
      <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm space-y-4">
        
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative max-w-sm w-full">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search by student name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-650 transition text-xs"
            />
          </div>
          <div className="text-xs text-slate-500 flex items-center gap-1.5 font-medium">
            <Award className="w-4 h-4 text-purple-400" />
            <span>Click column headers to sort rows.</span>
          </div>
        </div>

        {/* Scrollable sheet */}
        <div className="border border-slate-850 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-850 text-slate-400 font-semibold uppercase tracking-wider select-none">
                <th className="p-4 cursor-pointer hover:bg-slate-900 hover:text-white transition" onClick={() => handleSort('studentName')}>
                  <div className="flex items-center gap-1.5">
                    <span>Student Name</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-500" />
                  </div>
                </th>
                
                {currentEval.questions.map((q) => (
                  <th key={q.id} className="p-4 cursor-pointer hover:bg-slate-900 hover:text-white transition text-center" onClick={() => handleSort(q.id)}>
                    <div className="flex items-center justify-center gap-1.5">
                      <span>{q.id} <span className="text-[10px] text-slate-500">({q.maxMarks}M)</span></span>
                      <ArrowUpDown className="w-3 h-3 text-slate-500" />
                    </div>
                  </th>
                ))}

                {uniqueSections.map((sec) => (
                  <th key={sec} className="p-4 cursor-pointer hover:bg-slate-900 hover:text-white transition text-center font-bold" onClick={() => handleSort(sec)}>
                    <div className="flex items-center justify-center gap-1.5">
                      <span>{sec}</span>
                      <ArrowUpDown className="w-3 h-3 text-slate-500" />
                    </div>
                  </th>
                ))}

                <th className="p-4 cursor-pointer hover:bg-slate-900 hover:text-white transition text-center bg-purple-950/20 font-bold" onClick={() => handleSort('total')}>
                  <div className="flex items-center justify-center gap-1.5 text-purple-400">
                    <span>Total Score <span className="text-[10px] text-purple-500">({currentEval.questions.reduce((a,q)=>a+q.maxMarks, 0)}M)</span></span>
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850 text-slate-350 font-medium">
              {sortedRows.map((row) => (
                <tr key={row.studentId} className="hover:bg-slate-900/20 transition">
                  <td className="p-4 font-semibold text-slate-200">
                    <p>{row.studentName}</p>
                    <span className="text-[9px] font-normal text-slate-500">{row.studentId}</span>
                  </td>
                  
                  {currentEval.questions.map((q) => (
                    <td key={q.id} className="p-4 text-center text-slate-300">
                      {row[q.id]?.toFixed(1) || '0.0'}
                    </td>
                  ))}

                  {uniqueSections.map((sec) => (
                    <td key={sec} className="p-4 text-center font-bold text-slate-400">
                      {row[sec]?.toFixed(1) || '0.0'}
                    </td>
                  ))}

                  <td className="p-4 text-center font-extrabold text-white bg-purple-950/10">
                    {row.total?.toFixed(1) || '0.0'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
