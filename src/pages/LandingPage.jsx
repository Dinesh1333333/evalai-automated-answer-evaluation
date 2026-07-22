import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  UploadCloud, 
  Sparkles, 
  BarChart3, 
  GraduationCap, 
  ArrowRight, 
  CheckCircle,
  FileCheck,
  Shield,
  Layers
} from 'lucide-react';

export default function LandingPage() {
  const steps = [
    {
      icon: UploadCloud,
      title: "1. Upload Material",
      desc: "Faculty uploads the exam question paper and handwritten answer sheets in bulk.",
      color: "from-blue-500/20 to-cyan-500/20 text-cyan-400"
    },
    {
      icon: Sparkles,
      title: "2. AI Auto-Evaluation",
      desc: "EvalAI transcribes handwriting, maps answers to custom rubrics, and grades them.",
      color: "from-purple-500/20 to-indigo-500/20 text-purple-400"
    },
    {
      icon: FileCheck,
      title: "3. Human in the Loop",
      desc: "Review grading cards, refine scores, and approve the complete marks matrix.",
      color: "from-pink-500/20 to-rose-500/20 text-pink-400"
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "Advanced OCR & Handwriting Recognition",
      desc: "Deep neural networks transcribe handwritten script across various writing styles, preserving format."
    },
    {
      icon: Shield,
      title: "Fair & Transparent Rubrics",
      desc: "AI-generated grading criteria based on key concepts ensure bias-free grading. Instructors retain 100% control."
    },
    {
      icon: BarChart3,
      title: "Comprehensive Analytics & Matrix",
      desc: "Instantly analyze class averages, question difficulty distribution, and export grading spreadsheets."
    },
    {
      icon: GraduationCap,
      title: "Personalized AI Doubt Assistant",
      desc: "Students can chat with a dedicated AI model about specific questions, explanation gaps, and feedback."
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-purple-500/30 overflow-x-hidden">
      {/* Background Decorative Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl -z-10 animate-pulse-slow"></div>

      {/* Header */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between border-b border-slate-900/60 sticky top-0 bg-slate-950/80 backdrop-blur z-50">
        <div className="flex items-center gap-3">
          <div className="bg-purple-600/10 border border-purple-500/30 p-2 rounded-lg">
            <Brain className="w-6 h-6 text-purple-400 animate-float" />
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">EvalAI</span>
        </div>
        <Link 
          to="/login" 
          className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/20 transition flex items-center gap-2 group"
        >
          Sign In
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
        </Link>
      </nav>

      {/* Hero Section */}
      <header className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-semibold text-purple-400 mb-8 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Automated Handwritten Answer Grading</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight mb-6">
          Next-Gen AI Evaluation <br />
          For <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">Answer Scripts</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          EvalAI reads handwritten sheets, maps responses to AI-generated rubrics, and handles the heavy lifting, keeping educators in complete control.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link 
            to="/login" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-xl shadow-purple-600/10 transition flex items-center justify-center gap-2"
          >
            Launch Platform Demo
            <ArrowRight className="w-5 h-5" />
          </Link>
          <a 
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-4 rounded-xl font-semibold bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-200 transition"
          >
            Explore How It Works
          </a>
        </div>
      </header>

      {/* Stats Board */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-sm text-center">
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">95%+</h3>
            <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest font-semibold">OCR Accuracy</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">10x</h3>
            <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest font-semibold">Grading Efficiency</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">0%</h3>
            <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest font-semibold">Grading Bias</p>
          </div>
          <div>
            <h3 className="text-3xl md:text-4xl font-extrabold text-white">100%</h3>
            <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest font-semibold">Faculty Control</p>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-20">
        <h2 className="text-3xl font-bold text-center text-white mb-4">Inside the Evaluation Loop</h2>
        <p className="text-center text-slate-400 max-w-xl mx-auto mb-16">
          A seamless human-in-the-loop pipeline designed to automate grading workloads without sacrificing standards.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, index) => {
            const Icon = s.icon;
            return (
              <div 
                key={index}
                className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800/80 hover:border-slate-700/60 transition group flex flex-col items-start"
              >
                <div className={`p-3.5 rounded-xl bg-gradient-to-br ${s.color} mb-6`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-900/60">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              A Platform Engineered <br />For Modern Universities
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              EvalAI is built with teachers and students in mind. It automates repetitive grading, standardizes feedback, and empowers students to clear doubts in real-time.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 text-sm">Faculty approves AI rubrics and adjusts grades with human oversight.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 text-sm">Students access instant evaluations and download verified transcripts.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-purple-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 text-sm">Downloadable CSV / Excel matrices with detailed question breakdown logs.</span>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, index) => {
              const Icon = f.icon;
              return (
                <div key={index} className="p-6 rounded-2xl bg-slate-900/25 border border-slate-800/80">
                  <Icon className="w-5 h-5 text-purple-400 mb-4" />
                  <h4 className="font-bold text-white text-sm mb-2">{f.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-500 bg-slate-950">
        <p>&copy; 2026 EvalAI Inc. Built for educational excellence. All rights reserved.</p>
      </footer>
    </div>
  );
}
