
import React, { useState, useEffect } from 'react';
import { 
  Users, Wallet, CheckCircle, XCircle, 
  CreditCard, Loader2, Search, Plus, Power
} from 'lucide-react';
import { api } from '../services/mockApi';
import { User, UserRole, SalaryPayment } from '../types';

export const WorkerManagement: React.FC = () => {
  const [workers, setWorkers] = useState<User[]>([]);
  const [payments, setPayments] = useState<SalaryPayment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isPaying, setIsPaying] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [userData, salData] = await Promise.all([api.getUsers(), api.getSalaries()]);
    setWorkers(userData.filter(u => u.role === UserRole.WORKER));
    setPayments(salData);
    setLoading(false);
  };

  const handleToggleStatus = async (workerId: string, currentIsActive: boolean) => {
    await api.updateUser(workerId, { isActive: !currentIsActive });
    loadData();
  };

  const handlePaySalary = async (worker: User) => {
    if (!worker.salary) return;
    
    const month = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
    
    // Check if already paid for this month
    const alreadyPaid = payments.find(p => p.workerId === worker.id && p.month === month);
    if (alreadyPaid) {
      alert(`${worker.name} has already been paid for ${month}.`);
      return;
    }

    setIsPaying(worker.id);
    try {
      await api.paySalary({
        workerId: worker.id,
        amount: worker.salary,
        paymentDate: new Date().toISOString().split('T')[0],
        month: month
      });
      loadData();
    } finally {
      setIsPaying(null);
    }
  };

  const filteredWorkers = workers.filter(w => 
    w.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white">Staff Command</h1>
        <p className="text-slate-400">Manage payroll and working status of gym workers</p>
      </div>

      <div className="flex items-center space-x-4 bg-slate-900 border border-slate-800 p-2 rounded-xl focus-within:border-amber-500 transition-all">
        <Search className="text-slate-500 ml-2" size={20} />
        <input 
          type="text" 
          placeholder="Search staff by name..." 
          className="bg-transparent border-none text-white focus:ring-0 flex-1 py-2 outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredWorkers.map(worker => {
          const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
          const isPaidThisMonth = payments.some(p => p.workerId === worker.id && p.month === currentMonth);
          
          return (
            <div key={worker.id} className={`bg-slate-900 border ${worker.isActive ? 'border-slate-800' : 'border-rose-500/30 grayscale'} p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all`}>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center text-2xl font-black text-amber-500 border border-slate-700 shadow-xl">
                    {worker.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-900 ${worker.isActive ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{worker.name}</h3>
                  <p className="text-slate-400 text-sm">{worker.email}</p>
                  <div className="flex space-x-4 mt-2">
                    <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">Joined {worker.joinDate}</div>
                    <div className="text-[10px] text-emerald-500 uppercase font-black tracking-widest">Base: ₹{worker.salary?.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <p className="text-xs text-slate-500 uppercase font-black tracking-widest">Status</p>
                  <button 
                    onClick={() => handleToggleStatus(worker.id, worker.isActive)}
                    className={`mt-1 flex items-center space-x-2 text-sm font-bold ${worker.isActive ? 'text-emerald-400' : 'text-rose-400'}`}
                  >
                    {worker.isActive ? <CheckCircle size={16} /> : <XCircle size={16} />}
                    <span>{worker.isActive ? 'Active Staff' : 'Inactive'}</span>
                  </button>
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-500 uppercase font-black tracking-widest">Payroll ({currentMonth.split(' ')[0]})</p>
                  <div className={`mt-1 flex items-center space-x-2 text-sm font-bold ${isPaidThisMonth ? 'text-emerald-500' : 'text-amber-500 animate-pulse'}`}>
                    {isPaidThisMonth ? <CreditCard size={16} /> : <Wallet size={16} />}
                    <span>{isPaidThisMonth ? 'Settled' : 'Unpaid'}</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button 
                    onClick={() => handlePaySalary(worker)}
                    disabled={isPaidThisMonth || !worker.isActive || isPaying === worker.id}
                    className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-900 font-black rounded-xl transition-all shadow-lg flex items-center space-x-2"
                  >
                    {isPaying === worker.id ? <Loader2 className="animate-spin" size={20} /> : <Wallet size={20} />}
                    <span>{isPaidThisMonth ? 'Payment Sent' : 'Disburse Salary'}</span>
                  </button>
                  <button 
                    onClick={() => handleToggleStatus(worker.id, worker.isActive)}
                    className="p-3 bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-slate-700 rounded-xl transition-all"
                  >
                    <Power size={20} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {filteredWorkers.length === 0 && !loading && (
          <div className="p-12 text-center text-slate-600 bg-slate-900/50 rounded-2xl border border-slate-800">
            <Users size={48} className="mx-auto mb-4 opacity-10" />
            <p className="font-bold uppercase tracking-widest text-xs">No Staff Records Found</p>
          </div>
        )}
      </div>
    </div>
  );
};
