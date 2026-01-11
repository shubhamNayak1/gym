
import React, { useState, useEffect } from 'react';
import { Clock, LogIn, LogOut, Search, UserCheck, Activity, User as UserIcon } from 'lucide-react';
import { api } from '../services/mockApi';
import { AttendanceRecord, User, UserRole } from '../types';
import { useAuth } from '../context/AuthContext';

export const Attendance: React.FC = () => {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [athletes, setAthletes] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const { user, isAdmin, isCustomer, isWorker } = useAuth();

  useEffect(() => {
    loadData();
  }, [user]);

  const loadData = async () => {
    setLoading(true);
    let attData: AttendanceRecord[];
    const userData = await api.getUsers();
    
    if (isCustomer && user) {
      attData = await api.getAttendanceByUserId(user.id);
    } else {
      attData = await api.getAttendance();
    }

    setRecords(attData.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    setAthletes(userData.filter(u => u.role === UserRole.CUSTOMER || u.role === UserRole.WORKER));
    setLoading(false);
  };

  const handleLog = async (userId: string, status: 'IN' | 'OUT') => {
    await api.logAttendance(userId, status);
    loadData();
  };

  const getUserName = (id: string) => athletes.find(a => a.id === id)?.name || 'Unknown';

  const getUserStatus = (userId: string) => {
    const userRecords = records.filter(r => r.userId === userId).sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    return userRecords.length > 0 ? userRecords[0].status : 'OUT';
  };

  const filteredAthletes = athletes.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentStatus = user ? getUserStatus(user.id) : 'OUT';

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Activity className="animate-spin text-amber-500" size={40} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-white">{isCustomer ? 'My Check-ins' : 'Live Floor'}</h1>
          <p className="text-slate-400">{isCustomer ? 'Your gym visitation history' : 'Check-in / Check-out management'}</p>
        </div>
        {isCustomer && user && (
          <div className="flex items-center space-x-3 bg-slate-900 border border-slate-800 p-3 rounded-2xl shadow-xl">
             <div className={`p-2 rounded-xl ${currentStatus === 'IN' ? 'bg-emerald-500/20 text-emerald-500' : 'bg-slate-800 text-slate-500'}`}>
                {currentStatus === 'IN' ? <Clock className="animate-pulse" /> : <UserIcon />}
             </div>
             <div>
               <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Current Session</p>
               <div className="flex space-x-2 mt-1">
                 <button 
                  onClick={() => handleLog(user.id, 'IN')}
                  disabled={currentStatus === 'IN'}
                  className={`px-3 py-1 text-xs font-black rounded-lg transition-all ${currentStatus === 'IN' ? 'bg-slate-800 text-slate-600' : 'bg-emerald-500 text-slate-900 hover:bg-emerald-400'}`}
                 >
                   CHECK IN
                 </button>
                 <button 
                  onClick={() => handleLog(user.id, 'OUT')}
                  disabled={currentStatus === 'OUT'}
                  className={`px-3 py-1 text-xs font-black rounded-lg transition-all ${currentStatus === 'OUT' ? 'bg-slate-800 text-slate-600' : 'bg-rose-500 text-slate-900 hover:bg-rose-400'}`}
                 >
                   CHECK OUT
                 </button>
               </div>
             </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {!isCustomer && (
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
              <h3 className="text-lg font-bold text-white mb-4">Fast Check-in</h3>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                  type="text" 
                  placeholder="Search athlete..." 
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
                {filteredAthletes.map(athlete => {
                  const status = getUserStatus(athlete.id);
                  return (
                    <div key={athlete.id} className="flex items-center justify-between p-3 bg-slate-800/50 border border-slate-700 rounded-xl">
                      <div className="flex-1 min-w-0 pr-2">
                        <p className="text-sm font-bold text-white truncate">{athlete.name}</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-tighter truncate">
                          {athlete.role} • <span className={status === 'IN' ? 'text-emerald-500 font-bold' : 'text-slate-500'}>{status}</span>
                        </p>
                      </div>
                      <div className="flex space-x-2 shrink-0">
                        <button 
                          onClick={() => handleLog(athlete.id, 'IN')}
                          disabled={status === 'IN'}
                          className={`p-2 rounded-lg transition-all ${status === 'IN' ? 'bg-slate-700 text-slate-500 opacity-50' : 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white'}`}
                          title="Check In"
                        >
                          <LogIn size={18} />
                        </button>
                        <button 
                          onClick={() => handleLog(athlete.id, 'OUT')}
                          disabled={status === 'OUT'}
                          className={`p-2 rounded-lg transition-all ${status === 'OUT' ? 'bg-slate-700 text-slate-500 opacity-50' : 'bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white'}`}
                          title="Check Out"
                        >
                          <LogOut size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Logs List */}
        <div className={isCustomer ? 'lg:col-span-3' : 'lg:col-span-2'}>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">{isCustomer ? 'Personal History' : 'Entry/Exit Logs'}</h3>
              <UserCheck className="text-amber-500" />
            </div>
            <div className="divide-y divide-slate-800 max-h-[600px] overflow-y-auto">
              {records.map(record => (
                <div key={record.id} className="p-4 flex items-center justify-between hover:bg-slate-800/20 transition-all">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      record.status === 'IN' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-rose-500/10 text-rose-500'
                    }`}>
                      {record.status}
                    </div>
                    <div>
                      <p className="text-white font-bold">{getUserName(record.userId)}</p>
                      <div className="flex items-center text-xs text-slate-500 mt-0.5">
                        <Clock size={12} className="mr-1" />
                        {new Date(record.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <div className={`text-xs font-black uppercase tracking-widest ${
                    record.status === 'IN' ? 'text-emerald-500' : 'text-rose-500'
                  }`}>
                    {record.status === 'IN' ? 'Session Started' : 'Session Ended'}
                  </div>
                </div>
              ))}
              {records.length === 0 && (
                <div className="p-12 text-center text-slate-500">
                  <Clock size={40} className="mx-auto mb-4 opacity-20" />
                  No logs found.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
