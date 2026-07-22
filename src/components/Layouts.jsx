import React from 'react';
import { Navigate, Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useEval } from '../context/EvalContext';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Download, 
  LogOut, 
  Brain, 
  GraduationCap,
  User,
  Settings,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

// Common top navbar for dashboard shells
export function Topbar({ user, onLogout }) {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/60 backdrop-blur px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div className="bg-purple-600/10 border border-purple-500/30 p-2 rounded-lg">
          <Brain className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <span className="font-bold text-lg bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">EvalAI</span>
          <span className="ml-2 text-xs font-semibold px-2 py-0.5 bg-slate-800 text-slate-400 rounded-full border border-slate-700/50 uppercase tracking-wider">
            {user?.role}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 text-right">
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-200">{user?.name}</p>
            <p className="text-xs text-slate-400">{user?.email}</p>
          </div>
          <img 
            src={user?.avatar} 
            alt={user?.name} 
            className="w-9 h-9 rounded-full ring-2 ring-purple-500/20 object-cover" 
          />
        </div>
        <button 
          onClick={onLogout}
          className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition"
          title="Sign Out"
        >
          <LogOut className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}

// Layout wrapper for Faculty Pages
export function FacultyLayout() {
  const { currentUser, logout } = useEval();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (currentUser.role !== 'faculty') {
    return <Navigate to="/student" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Dashboard', path: '/faculty', icon: LayoutDashboard },
    { label: 'Create Evaluation', path: '/faculty/create', icon: PlusCircle },
    { label: 'Download Center', path: '/faculty/downloads', icon: Download },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Topbar user={currentUser} onLogout={handleLogout} />
      
      <div className="flex flex-1 relative">
        {/* Desktop Sidebar */}
        <aside className="w-64 border-r border-slate-800 bg-slate-900/20 hidden md:block p-4 sticky top-16 h-[calc(100vh-4rem)]">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || 
                               (item.path !== '/faculty' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition font-medium ${
                    isActive 
                      ? 'bg-purple-600/10 border border-purple-500/30 text-purple-400' 
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 border border-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Mobile menu toggle */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden fixed bottom-6 right-6 z-50 bg-purple-600 hover:bg-purple-700 text-white p-4 rounded-full shadow-lg transition"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur md:hidden flex justify-end">
            <nav className="w-64 bg-slate-900 border-l border-slate-800 p-6 flex flex-col gap-4">
              <span className="font-bold text-lg text-slate-200 mb-6">Faculty Menu</span>
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                      isActive 
                        ? 'bg-purple-600/10 border border-purple-500/30 text-purple-400' 
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 border border-transparent'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-6 max-w-7xl mx-auto w-full overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// Layout wrapper for Student Pages
export function StudentLayout() {
  const { currentUser, logout } = useEval();
  const location = useLocation();
  const navigate = useNavigate();

  if (!currentUser) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (currentUser.role !== 'student') {
    return <Navigate to="/faculty" replace />;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { label: 'Student Dashboard', path: '/student', icon: LayoutDashboard }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Topbar user={currentUser} onLogout={handleLogout} />
      
      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside className="w-64 border-r border-slate-800 bg-slate-900/20 hidden md:block p-4 sticky top-16 h-[calc(100vh-4rem)]">
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || 
                               (item.path !== '/student' && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition font-medium ${
                    isActive 
                      ? 'bg-purple-600/10 border border-purple-500/30 text-purple-400' 
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/40 border border-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-6 max-w-7xl mx-auto w-full overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
