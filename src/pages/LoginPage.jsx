import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { Brain, GraduationCap, School, Mail, ArrowRight, Info, CheckCircle } from 'lucide-react';

export default function LoginPage() {
  const location = useLocation();
  const [role, setRole] = useState(location.state?.signupRole || 'faculty');
  const [email, setEmail] = useState(location.state?.signupEmail || 'sarah.jenkins@evalai.edu');
  const [password, setPassword] = useState(location.state?.signupSuccess ? '' : 'password123');
  const [success, setSuccess] = useState(location.state?.signupSuccess ? 'Account created successfully! Please sign in.' : '');
  const [error, setError] = useState('');
  
  const { login } = useEval();
  const navigate = useNavigate();

  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    setSuccess('');
    if (selectedRole === 'faculty') {
      setEmail('sarah.jenkins@evalai.edu');
      setPassword('password123');
    } else {
      setEmail('alex.wright@evalai.edu');
      setPassword('password123');
    }
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Empty fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Invalid email.');
      return;
    }

    try {
      const user = login(email, password, role);
      if (user.role === 'faculty') {
        navigate('/faculty');
      } else {
        navigate('/student');
      }
    } catch (err) {
      setError(err.message || 'Invalid credentials.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl -z-10"></div>

      <div className="w-full max-w-md p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md shadow-2xl">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex bg-purple-600/10 border border-purple-500/30 p-2.5 rounded-xl mb-4">
            <Brain className="w-8 h-8 text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Access EvalAI</h2>
          <p className="text-sm text-slate-400 mt-1">Enter your details to access the evaluation dashboard</p>
        </div>

        {/* Role Toggle Switcher */}
        <div className="grid grid-cols-2 p-1 bg-slate-950/80 border border-slate-800/60 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => handleRoleChange('faculty')}
            className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition ${
              role === 'faculty' 
                ? 'bg-purple-600 text-white shadow' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <School className="w-4 h-4" />
            <span>Faculty</span>
          </button>
          <button
            type="button"
            onClick={() => handleRoleChange('student')}
            className={`flex items-center justify-center gap-2 py-2.5 text-sm font-semibold rounded-lg transition ${
              role === 'student' 
                ? 'bg-purple-600 text-white shadow' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Student</span>
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError(''); }}
                placeholder="you@university.edu"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-650 transition text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-650 transition text-sm"
            />
          </div>

          {success && (
            <p className="text-xs font-medium text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg flex items-center gap-1.5 animate-pulse">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{success}</span>
            </p>
          )}

          {error && (
            <p className="text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl text-sm font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center justify-center gap-2 group mt-6 cursor-pointer"
          >
            <span>Login as {role === 'faculty' ? 'Faculty' : 'Student'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </button>
        </form>

        <div className="mt-4 text-center text-xs text-slate-450">
          New to EvalAI?{' '}
          <Link to="/signup" className="text-purple-400 hover:text-purple-300 font-semibold transition">
            Sign Up here
          </Link>
        </div>

        {/* Demo info note */}
        <div className="mt-6 p-3.5 bg-slate-950/60 border border-slate-800/80 rounded-xl flex gap-3 text-xs text-slate-400 leading-normal">
          <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-slate-200">Demo Accounts (Password: <code className="text-purple-300">password123</code>):</span><br />
            Faculty: <code className="text-purple-400 font-mono">sarah.jenkins@evalai.edu</code><br />
            Student: <code className="text-purple-400 font-mono">alex.wright@evalai.edu</code>
          </div>
        </div>
      </div>
    </div>
  );
}
