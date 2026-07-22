import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  ArrowLeft, 
  Bot, 
  Send, 
  Info, 
  Brain, 
  User,
  HelpCircle,
  Clock,
  ChevronRight,
  Sparkles,
  BookOpen,
  Calculator
} from 'lucide-react';

export default function StudentDoubtAssistant() {
  const { evalId } = useParams();
  const location = useLocation();
  const { currentUser, evaluations, studentResults } = useEval();

  const queryParams = new URLSearchParams(location.search);
  const studentId = queryParams.get('demoUser') || currentUser?.id || 'S01';
  const queryQId = queryParams.get('q') || 'general';

  const currentEval = evaluations.find(e => e.id === evalId);
  const studentGrades = studentResults[studentId]?.[evalId];

  // Active question context state (can be 'general' or specific qId)
  const [activeQId, setActiveQId] = useState(queryQId);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Chat conversation state
  const [messages, setMessages] = useState([
    {
      id: 'msg_1',
      sender: 'bot',
      text: `Hello! I am your AI Doubt Assistant for ${currentEval?.title || 'this exam'}. I have access to your full answer script, model keys, and feedback logs. Ask me any question about your grades or general educational concepts!`,
      timestamp: 'Just now'
    }
  ]);

  // Seeded general chatbot queries
  const presetQueries = {
    general: [
      { label: 'Explain reinforcement learning', query: 'Explain reinforcement learning in simple words.' },
      { label: 'Why did I lose marks in Q3?', query: 'Why did I lose marks in Q3?' },
      { label: 'Compare Quick Sort & Merge Sort', query: 'Tell me the differences between Quick Sort and Merge Sort.' }
    ],
    Q1: [
      { label: 'Why did I lose marks in Q1?', query: 'Why did I lose marks on Stack vs Queue?' },
      { label: 'What is LIFO?', query: 'Explain what LIFO means in simple terms.' }
    ],
    Q2: [
      { label: 'Explain Dijkstra edge relaxation', query: 'What is Dijkstra edge relaxation?' },
      { label: 'Why did I lose marks on Q2?', query: 'Why did I get 11.5/15 on Q2?' }
    ],
    Q3: [
      { label: 'Why did I lose marks in Q3?', query: 'Why was 1.0 mark deducted on Q3?' },
      { label: 'Tell me about Floyd pointers', query: 'How does Floyd tortoise and hare pointer cycle detection work?' }
    ],
    Q4: [
      { label: 'Explain sorting stability', query: 'What does sorting stability mean?' },
      { label: 'Why did I lose marks in Q4?', query: 'Tell me about my Quick/Merge comparison marks.' }
    ]
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!currentEval || !studentGrades) {
    return <div className="text-center py-12 text-slate-400">Exam context not found.</div>;
  }

  const activeQuestion = currentEval.questions.find(q => q.id === activeQId);
  const activeGrade = studentGrades[activeQId];

  // Helper response matching logic
  const matchResponse = (text) => {
    const textLower = text.toLowerCase();
    
    // Check general concepts
    if (textLower.includes('reinforcement')) {
      return "Reinforcement learning is a type of machine learning where an agent learns by receiving rewards for good actions and penalties for bad actions, similar to training a pet with treats.";
    }
    if (textLower.includes('machine learning')) {
      return "Machine Learning (ML) is a subset of Artificial Intelligence where algorithms build mathematical models based on sample data to make predictions or decisions without being explicitly programmed.";
    }

    // Check specific question markings
    if (textLower.includes('q1') || textLower.includes('first question') || textLower.includes('stack')) {
      const score = studentGrades['Q1']?.score || 0.0;
      return `For Q1 (Stack vs Queue comparison), you scored ${score}/10.0. You lost 1.0 mark under Completeness because your script did not state that the stack top pointer updates dynamically during push and pop operations.`;
    }
    if (textLower.includes('q2') || textLower.includes('dijkstra') || textLower.includes('second question')) {
      const score = studentGrades['Q2']?.score || 0.0;
      return `For Q2 (Dijkstra's Algorithm), you scored ${score}/15.0. You lost 3.5 marks because you missed writing out the formal edge relaxation inequality: "if dist[u] + weight(u,v) < dist[v], update dist[v] = dist[u] + w". Stating it conceptually is good, but the math is required.`;
    }
    if (textLower.includes('q3') || textLower.includes('cycle') || textLower.includes('third question')) {
      const score = studentGrades['Q3']?.score || 0.0;
      return `For Q3 (Floyd's Cycle Detection), you scored ${score}/15.0. You only lost 1.0 mark because your description of the auxiliary space footprint was very brief. You wrote 'Space is O(1)' without explaining that it is because only two pointer reference variables (slow and fast) are allocated.`;
    }
    if (textLower.includes('q4') || textLower.includes('quick sort') || textLower.includes('merge sort') || textLower.includes('fourth question')) {
      const score = studentGrades['Q4']?.score || 0.0;
      return `For Q4 (Quick vs Merge Sort), you scored ${score}/10.0. You lost 1.5 marks because: (1) you did not explain that Quick Sort's worst case (O(N^2)) happens on already sorted/reverse-sorted inputs with poor pivot choices, and (2) you missed comparing in-place vs out-of-place attributes.`;
    }

    // Default responses based on active context
    if (activeQId !== 'general' && activeGrade) {
      if (textLower.includes('why') || textLower.includes('marks') || textLower.includes('lose') || textLower.includes('deduct')) {
        return `Looking at ${activeQId} feedback: "${activeGrade.feedback}". You scored ${activeGrade.score}/${activeQuestion?.maxMarks} marks. Let me know if you need help understanding the correctness weights!`;
      }
      return `For question ${activeQId}, the expected answer model was: "${activeQuestion?.expectedAnswer}". Your transcribed answer was: "${activeGrade.transcript}". I can explain any specific concept inside these texts!`;
    }

    return "I am your general educational tutor. I have access to your full answer transcript and marks matrix. Feel free to select a specific question on the left to analyze, or ask me about general subjects like 'Explain sorting stability' or 'What is reinforcement learning?'";
  };

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    // 1. Add User Message
    const userMsg = {
      id: `msg_u_${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    
    // 2. Trigger Typing Loader
    setIsTyping(true);

    // 3. Fetch Simulated Streaming Answer
    setTimeout(() => {
      const reply = matchResponse(textToSend);
      setIsTyping(false);

      const botMsg = {
        id: `msg_b_${Date.now()}`,
        sender: 'bot',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, botMsg]);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Back button */}
      <div>
        <Link 
          to={`/student/exam/${evalId}?demoUser=${studentId}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-200 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Exam Results</span>
        </Link>
      </div>

      {/* Main Grid: Left sidebar (Context Selection) & Right (Chat Panel) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        
        {/* Left Side: Dynamic Context Switcher & Question Details */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col justify-between h-[540px]">
          <div className="space-y-4 overflow-y-auto pr-1">
            <div className="border-b border-slate-800/60 pb-3">
              <span className="text-[9px] font-bold text-purple-400 uppercase tracking-widest block">Active Chat Scope</span>
              
              {/* Dropdown Selector */}
              <select
                value={activeQId}
                onChange={(e) => setActiveQId(e.target.value)}
                className="w-full mt-2 px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-200 text-xs transition"
              >
                <option value="general">General / All Questions</option>
                {currentEval.questions.map(q => (
                  <option key={q.id} value={q.id}>{q.id}: {q.text.substring(0, 30)}...</option>
                ))}
              </select>
            </div>

            {/* Scoped Details Panel */}
            {activeQId === 'general' ? (
              <div className="space-y-3">
                <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest block">Exam Overview</span>
                <p className="text-xs text-slate-350 leading-relaxed font-semibold">
                  Course Code: <strong className="text-purple-400 font-mono">{currentEval.class}</strong>
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Select a specific question above to drill down into the rubrics and scoring details. Ask general definitions in the chat window.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest block">Question Text</span>
                  <h4 className="text-xs font-bold text-white leading-relaxed mt-0.5">{activeQuestion?.text}</h4>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 font-medium">
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-850">
                    <span className="text-slate-500 block">Marks Obtained</span>
                    <strong className="text-emerald-450">{activeGrade?.score} / {activeQuestion?.maxMarks}</strong>
                  </div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-850">
                    <span className="text-slate-500 block">Correctness</span>
                    <strong className="text-slate-200">{activeGrade?.rubric_breakdown.correctness}%</strong>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] font-semibold text-slate-500 uppercase tracking-widest block">Deduction Explanation</span>
                  <p className="text-xs text-slate-400 italic leading-relaxed mt-1 font-medium bg-slate-950/40 p-2.5 rounded-lg border border-slate-850/60">
                    "{activeGrade?.feedback}"
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-slate-950/65 border border-slate-850 rounded-xl flex gap-2 text-[10px] text-slate-450 leading-normal">
            <Info className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
            <span>AI assistant has context of your scanned scripts, marks matrix details, and missing concepts.</span>
          </div>
        </div>

        {/* Right Side: Standalone Doubt Assistant Chat */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm flex flex-col h-[540px]">
          {/* Header */}
          <div className="border-b border-slate-800/60 pb-3 mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-purple-600/10 border border-purple-500/30 flex items-center justify-center">
                <Bot className="w-4 h-4 text-purple-400" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm">AI General Doubt Assistant</h3>
                <span className="text-[9px] text-slate-500 font-semibold uppercase tracking-wider">Exam: {currentEval.title}</span>
              </div>
            </div>
            {activeQId !== 'general' && (
              <span className="px-2 py-0.5 text-[9px] bg-purple-600/25 border border-purple-500/30 text-purple-300 rounded font-semibold">
                Focused: {activeQId}
              </span>
            )}
          </div>

          {/* Conversation view */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-4">
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div key={msg.id} className={`flex gap-3 max-w-[85%] ${isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}>
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border mt-1 ${
                    isBot 
                      ? 'bg-purple-600/10 border-purple-500/20 text-purple-400' 
                      : 'bg-slate-800 border-slate-700 text-slate-300'
                  }`}>
                    {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  <div className="space-y-1">
                    <div className={`p-3 rounded-xl text-xs leading-relaxed ${
                      isBot 
                        ? 'bg-slate-950 border border-slate-850 text-slate-200' 
                        : 'bg-purple-650 text-white shadow shadow-purple-600/10'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-slate-655 block text-right px-1">{msg.timestamp}</span>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex gap-3 mr-auto max-w-[85%]">
                <div className="w-7 h-7 rounded-lg bg-purple-600/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0 animate-pulse mt-1">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3 bg-slate-950 border border-slate-850 rounded-xl text-xs text-slate-500 flex items-center gap-1.5 font-medium italic">
                  <span>Assistant is drafting concept explanation...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Preset Queries */}
          {!isTyping && (
            <div className="flex flex-wrap gap-2 mb-3 border-t border-slate-900/60 pt-3">
              {(presetQueries[activeQId] || presetQueries.general).map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q.query)}
                  className="px-3 py-1.5 bg-slate-950 border border-slate-850 hover:border-slate-750 rounded-lg text-[10px] font-semibold text-slate-400 hover:text-slate-200 transition text-left cursor-pointer"
                >
                  {q.label}
                </button>
              ))}
            </div>
          )}

          {/* Chat text input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder={
                activeQId === 'general' 
                  ? "Ask about marks, or say e.g. 'Explain Dijkstra edge relaxation'..."
                  : `Ask about Q${activeQId} score, expected answer, or grading weights...`
              }
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleSendMessage(inputText);
                }
              }}
              className="flex-1 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-600 transition text-xs"
            />
            <button
              onClick={() => handleSendMessage(inputText)}
              className="px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow shadow-purple-600/15 transition flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
