import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { Brain, GraduationCap, School, Mail, Lock, User, ArrowRight, Info } from 'lucide-react';

export default function SignupPage() {
  const [role, setRole] = useState('faculty'); // faculty | student
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  
  const { signUp } = useEval();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !password || !confirmPassword) {
      setError('Empty fields are not allowed.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Invalid email.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Password mismatch.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      await signUp({
        name: fullName,
        email,
        password,
        role
      });
      // Redirect to login with success state parameters
      navigate('/login', { state: { signupSuccess: true, signupEmail: email, signupRole: role } });
    } catch (err) {
      setError(err.message || 'Email already registered.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl -z-10"></div>

      <div className="w-full max-w-md p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 backdrop-blur-md shadow-2xl">
        {/* Brand */}
        <div className="text-center mb-6">
          <div className="inline-flex bg-purple-600/10 border border-purple-500/30 p-2.5 rounded-xl mb-4">
            <Brain className="w-8 h-8 text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Create Account</h2>
          <p className="text-sm text-slate-400 mt-1">Join EvalAI to start automatic scripts grading</p>
        </div>

        {/* Role Toggle Switcher */}
        <div className="grid grid-cols-2 p-1 bg-slate-950/80 border border-slate-800/60 rounded-xl mb-5">
          <button
            type="button"
            onClick={() => setRole('faculty')}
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
            onClick={() => setRole('student')}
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

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => { setFullName(e.target.value); setError(''); }}
                placeholder="John Doe"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-650 transition text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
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
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
                placeholder="Min 6 characters"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-650 transition text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Confirm Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => { setConfirmPassword(e.target.value); setError(''); }}
                placeholder="Re-enter password"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-purple-500 focus:outline-none text-slate-100 placeholder:text-slate-650 transition text-sm"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs font-medium text-red-400 bg-red-500/10 border border-red-500/20 p-3 rounded-lg animate-shake">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl text-sm font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/15 transition flex items-center justify-center gap-2 group mt-4 cursor-pointer"
          >
            <span>Sign Up</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-slate-450">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold transition">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
}
