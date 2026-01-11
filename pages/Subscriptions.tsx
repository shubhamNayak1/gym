
import React, { useState, useEffect } from 'react';
import { CreditCard, Calendar, Clock, Bell, UserPlus, RefreshCw } from 'lucide-react';
import { api } from '../services/mockApi';
import { Subscription, User, UserRole, SubscriptionStatus } from '../types';

export const Subscriptions: React.FC = () => {
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [customers, setCustomers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [extendingId, setExtendingId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const [sData, uData] = await Promise.all([api.getSubscriptions(), api.getUsers()]);
    setSubs(sData);
    setCustomers(uData.filter(u => u.role === UserRole.CUSTOMER));
    setLoading(false);
  };

  const handleExtend = async (subId: string) => {
    setExtendingId(subId);
    try {
      // Default extend by 1 month for demo
      await api.extendSubscription(subId, 1);
      await loadData();
    } finally {
      setExtendingId(null);
    }
  };

  const getCustomerName = (id: string) => customers.find(c => c.id === id)?.name || 'Unknown athlete';

  const sendWhatsAppReminder = (phone: string, name: string, expiryDate: string) => {
    alert(`IronFlow Integration: WhatsApp reminder sent to ${name} (${phone}) regarding expiry on ${expiryDate}`);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-white">Subscriptions</h1>
        <p className="text-slate-400">Manage memberships and renewals</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {subs.map(sub => {
          const customer = customers.find(c => c.id === sub.customerId);
          const daysLeft = Math.ceil((new Date(sub.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
          const isExpiringSoon = daysLeft > 0 && daysLeft <= 7;
          const isExtending = extendingId === sub.id;

          return (
            <div key={sub.id} className={`bg-slate-900 border ${isExpiringSoon ? 'border-amber-500/50 bg-amber-500/5' : 'border-slate-800'} p-6 rounded-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-800 rounded-xl text-amber-500 border border-slate-700">
                  <CreditCard size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{sub.planName}</h3>
                  <p className="text-slate-400 font-medium">{getCustomerName(sub.customerId)}</p>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <div className="flex items-center text-xs text-slate-500 uppercase tracking-wider font-bold">
                      <Calendar size={14} className="mr-1.5" />
                      Started {sub.startDate}
                    </div>
                    <div className="flex items-center text-xs text-slate-500 uppercase tracking-wider font-bold">
                      <Clock size={14} className="mr-1.5" />
                      Expires {sub.endDate}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-8">
                <div className="text-right">
                  <p className="text-sm text-slate-500 uppercase font-black tracking-widest">Status</p>
                  <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-black uppercase ${
                    sub.status === SubscriptionStatus.ACTIVE ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                  }`}>
                    {sub.status}
                  </span>
                </div>

                <div className="text-right min-w-[120px]">
                  <p className="text-sm text-slate-500 uppercase font-black tracking-widest">Time Remaining</p>
                  <p className={`text-xl font-black mt-1 ${isExpiringSoon ? 'text-amber-500 animate-pulse' : 'text-white'}`}>
                    {daysLeft > 0 ? `${daysLeft} Days` : 'EXPIRED'}
                  </p>
                </div>

                <div className="flex space-x-2">
                  <button 
                    onClick={() => customer && sendWhatsAppReminder(customer.phone, customer.name, sub.endDate)}
                    className="p-3 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-white rounded-xl transition-all"
                    title="Send WhatsApp Reminder"
                  >
                    <Bell size={20} />
                  </button>
                  <button 
                    onClick={() => handleExtend(sub.id)}
                    disabled={isExtending}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-xl transition-all flex items-center space-x-2 disabled:opacity-50"
                  >
                    {isExtending ? <RefreshCw className="animate-spin" size={18} /> : <span>Extend +1m</span>}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
