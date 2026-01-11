
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, Users, CreditCard, BarChart3, 
  UserCircle, Wallet, LogOut, Menu, X, Clock, Dumbbell, ShieldAlert
} from 'lucide-react';

const SidebarLink: React.FC<{ 
  to: string; 
  icon: React.ReactNode; 
  label: string; 
  onClick?: () => void 
}> = ({ to, icon, label, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
        isActive 
          ? 'bg-amber-500 text-slate-900 font-bold' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAdmin, isWorker, isCustomer, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard', roles: ['ADMIN'] },
    { to: '/users', icon: <Users size={20} />, label: 'Athlete Registry', roles: ['ADMIN'] },
    { to: '/staff', icon: <ShieldAlert size={20} />, label: 'Staff Command', roles: ['ADMIN'] },
    { to: '/subscriptions', icon: <CreditCard size={20} />, label: 'Subscriptions', roles: ['ADMIN'] },
    { to: '/reports', icon: <BarChart3 size={20} />, label: 'Financials', roles: ['ADMIN'] },
    { to: '/attendance', icon: <Clock size={20} />, label: 'Attendance', roles: ['ADMIN', 'WORKER', 'CUSTOMER'] },
    { to: '/profile', icon: <UserCircle size={20} />, label: 'My Profile', roles: ['ADMIN', 'WORKER', 'CUSTOMER'] },
    { to: '/salary', icon: <Wallet size={20} />, label: 'Salary Info', roles: ['WORKER'] },
  ].filter(item => {
    if (isAdmin) return item.roles.includes('ADMIN');
    if (isWorker) return item.roles.includes('WORKER');
    if (isCustomer) return item.roles.includes('CUSTOMER');
    return false;
  });

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <Dumbbell className="text-amber-500" />
          <h1 className="text-xl font-black text-white uppercase tracking-tighter">IronFlow</h1>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-slate-100">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-slate-900 border-r border-slate-800 
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:flex items-center space-x-2">
          <Dumbbell className="text-amber-500" size={32} />
          <h1 className="text-2xl font-black text-white uppercase tracking-tighter">IronFlow</h1>
        </div>

        <nav className="px-4 space-y-1 mt-4">
          {navItems.map((item) => (
            <SidebarLink 
              key={item.to} 
              {...item} 
              onClick={() => setIsSidebarOpen(false)} 
            />
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3 px-4 py-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-amber-500 font-bold">
              {user?.name.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate capitalize">{user?.role.toLowerCase()}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 w-full px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};
