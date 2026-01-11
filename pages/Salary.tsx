
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/mockApi';
import { SalaryPayment } from '../types';
import { Wallet, Download, CheckCircle, TrendingUp } from 'lucide-react';

export const Salary: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const [payments, setPayments] = useState<SalaryPayment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      if (isAdmin) {
        api.getSalaries().then(data => {
          setPayments(data);
          setLoading(false);
        });
      } else {
        api.getSalariesByWorkerId(user.id).then(data => {
          setPayments(data);
          setLoading(false);
        });
      }
    }
  }, [user, isAdmin]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black text-white">Compensation</h1>
          <p className="text-slate-400">Salary tracking and disbursement history</p>
        </div>
        <div className="bg-emerald-500/10 border border-emerald-500/20 px-6 py-3 rounded-2xl flex items-center">
          <TrendingUp className="text-emerald-500 mr-3" />
          <div>
            <p className="text-[10px] text-emerald-500 uppercase font-black tracking-widest">Base Payout</p>
            <p className="text-xl font-black text-white">₹{user?.salary?.toLocaleString()}</p>
          </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center">
            <Wallet className="mr-3 text-amber-500" />
            Payment History
          </h3>
          <button className="text-slate-400 hover:text-white transition-all flex items-center text-sm font-bold">
            <Download size={16} className="mr-2" /> Export PDF
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/50">
                <th className="px-6 py-4 text-slate-400 text-xs font-black uppercase tracking-widest">Billing Period</th>
                <th className="px-6 py-4 text-slate-400 text-xs font-black uppercase tracking-widest">Transaction Date</th>
                <th className="px-6 py-4 text-slate-400 text-xs font-black uppercase tracking-widest">Amount Disbursed</th>
                <th className="px-6 py-4 text-slate-400 text-xs font-black uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {payments.map(payment => (
                <tr key={payment.id} className="hover:bg-slate-800/30 transition-all">
                  <td className="px-6 py-4 font-bold text-white">{payment.month}</td>
                  <td className="px-6 py-4 text-slate-400">{payment.paymentDate}</td>
                  <td className="px-6 py-4 font-black text-emerald-400">₹{payment.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center text-emerald-500 text-sm font-bold bg-emerald-500/10 px-3 py-1 rounded-lg w-fit">
                      <CheckCircle size={14} className="mr-2" />
                      SETTLED
                    </div>
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                    No payment records found. Contact administration for details.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
