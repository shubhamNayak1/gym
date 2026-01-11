
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Dumbbell, ArrowRight, Loader2 } from 'lucide-react';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await login(email);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid credentials. Try using one of the demo accounts.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const demoAccounts = [
    { label: 'Admin Access', email: 'admin@gym.com', role: 'Admin' },
    { label: 'Staff Access', email: 'worker@gym.com', role: 'Worker' },
    { label: 'Customer Access', email: 'customer1@gym.com', role: 'Customer' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <div className="flex justify-center">
            <div className="bg-amber-500 p-3 rounded-2xl shadow-lg shadow-amber-500/20">
              <Dumbbell size={40} className="text-slate-900" />
            </div>
          </div>
          <h1 className="text-4xl font-black text-white uppercase tracking-tighter">IronFlow</h1>
          <p className="text-slate-400">Precision Management for Elite Fitness</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@ironflow.com"
                className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                required
              />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-3 rounded-xl flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <span>Initialize Console</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-800"></div></div>
            <div className="relative flex justify-center text-xs uppercase"><span className="bg-slate-900 px-2 text-slate-500">Quick Demo Access</span></div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {demoAccounts.map((account) => (
              <button
                key={account.email}
                onClick={() => setEmail(account.email)}
                className="flex items-center justify-between p-3 rounded-xl border border-slate-800 hover:border-amber-500/50 hover:bg-amber-500/5 transition-all text-left"
              >
                <div>
                  <p className="text-sm font-medium text-white">{account.label}</p>
                  <p className="text-xs text-slate-500">{account.email}</p>
                </div>
                <div className="text-xs font-bold text-amber-500 uppercase">{account.role}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
