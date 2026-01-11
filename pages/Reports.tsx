
import React, { useState, useEffect } from 'react';
import { 
  BarChart3, Download, FileText, PieChart, 
  ChevronDown, Filter, Calendar, Loader2
} from 'lucide-react';
import { api } from '../services/mockApi';
import { Subscription, SalaryPayment, User, UserRole } from '../types';

export const Reports: React.FC = () => {
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [salaries, setSalaries] = useState<SalaryPayment[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isExtracting, setIsExtracting] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('Q2 2024');
  const [showDropdown, setShowDropdown] = useState(false);

  const periods = ['Q2 2024', 'Q1 2024', 'Q4 2023', 'Q3 2023'];

  useEffect(() => {
    loadData();
  }, [selectedPeriod]);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await api.getReportData(selectedPeriod);
      setSubs(data.subscriptions);
      setSalaries(data.salaries);
      setUsers(data.users);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExtract = async () => {
    setIsExtracting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    const reportName = `IronFlow_Financial_Report_${selectedPeriod.replace(' ', '_')}.pdf`;
    alert(`Success: ${reportName} has been generated and is ready for download.`);
    setIsExtracting(false);
  };

  const totalRevenue = subs.reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = salaries.reduce((acc, curr) => acc + curr.amount, 0);
  const netProfit = totalRevenue - totalExpense;

  const ReportItem: React.FC<{ 
    title: string; 
    value: string; 
    icon: React.ReactNode; 
    color: string 
  }> = ({ title, value, icon, color }) => (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-center justify-between">
      <div>
        <p className="text-slate-500 text-xs font-black uppercase tracking-widest mb-1">{title}</p>
        <p className="text-2xl font-black text-white">{value}</p>
      </div>
      <div className={`p-3 rounded-xl ${color}`}>
        {icon}
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">Financial Intelligence</h1>
          <p className="text-slate-400">Profitability and expenditure metrics</p>
        </div>
        <div className="flex space-x-3 relative">
          <div className="relative">
            <button 
              onClick={() => setShowDropdown(!showDropdown)}
              className="bg-slate-800 text-white px-4 py-2 rounded-xl flex items-center font-bold text-sm border border-slate-700 min-w-[120px] justify-between"
            >
              <Calendar size={18} className="mr-2" /> 
              {selectedPeriod} 
              <ChevronDown size={16} className={`ml-2 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
            </button>
            {showDropdown && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden">
                {periods.map(p => (
                  <button
                    key={p}
                    onClick={() => {
                      setSelectedPeriod(p);
                      setShowDropdown(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-700 transition-colors ${selectedPeriod === p ? 'text-amber-500 font-bold' : 'text-slate-300'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <button 
            onClick={handleExtract}
            disabled={isExtracting}
            className="bg-amber-500 text-slate-900 px-6 py-2 rounded-xl font-bold flex items-center text-sm shadow-lg shadow-amber-500/20 disabled:opacity-50 min-w-[150px] justify-center"
          >
            {isExtracting ? <Loader2 className="animate-spin mr-2" size={18} /> : <Download size={18} className="mr-2" />}
            Extract Report
          </button>
        </div>
      </div>

      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <Loader2 className="animate-spin text-amber-500" size={40} />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ReportItem 
              title="Gross Revenue" 
              value={`₹${totalRevenue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} 
              icon={<FileText className="text-blue-400" />} 
              color="bg-blue-500/10"
            />
            <ReportItem 
              title="Staff Expenses" 
              value={`₹${totalExpense.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} 
              icon={<PieChart className="text-rose-400" />} 
              color="bg-rose-500/10"
            />
            <ReportItem 
              title="Operating Profit" 
              value={`₹${netProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} 
              icon={<BarChart3 className="text-emerald-400" />} 
              color="bg-emerald-500/10"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-white">Top Athletic Plans ({selectedPeriod})</h3>
                <Filter size={18} className="text-slate-500" />
              </div>
              <div className="space-y-4">
                {subs.length > 0 ? (
                  ['Annual Pro', 'Quarterly', 'Monthly'].map((plan, i) => {
                    const count = subs.filter(s => s.planName.includes(plan)).length;
                    const percent = Math.round((count / subs.length) * 100) || 0;
                    return (
                      <div key={plan} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-white font-medium">{plan}</span>
                          <span className="text-slate-400">{percent}% usage</span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${i === 0 ? 'bg-amber-500' : i === 1 ? 'bg-blue-500' : 'bg-slate-600'}`} 
                            style={{ width: `${percent}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-slate-500 text-center py-8">No data for this period</p>
                )}
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-6">Period Disbursements</h3>
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {salaries.map(sal => (
                  <div key={sal.id} className="flex items-center justify-between p-3 bg-slate-800/30 rounded-xl">
                    <div>
                      <p className="text-sm font-bold text-white">{users.find(u => u.id === sal.workerId)?.name}</p>
                      <p className="text-xs text-slate-500">{sal.month}</p>
                    </div>
                    <p className="text-emerald-400 font-bold">₹{sal.amount.toLocaleString()}</p>
                  </div>
                ))}
                {salaries.length === 0 && (
                  <p className="text-slate-500 text-center py-8">No salary data for this period</p>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
