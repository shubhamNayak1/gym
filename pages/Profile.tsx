
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/mockApi';
import { User, Subscription } from '../types';
import { Shield, Mail, Phone, Calendar, Dumbbell, Clock } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && user.role === 'CUSTOMER') {
      api.getSubscriptionByCustomerId(user.id).then(data => {
        if (data) setSubscription(data);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, [user]);

  if (!user) return null;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="relative h-48 bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-transparent"></div>
        <div className="absolute -bottom-12 left-8">
          <div className="w-32 h-32 rounded-3xl bg-slate-800 border-4 border-slate-950 flex items-center justify-center text-5xl font-black text-amber-500 shadow-2xl">
            {user.name.charAt(0)}
          </div>
        </div>
      </div>

      <div className="pt-4 flex flex-col md:flex-row md:items-end justify-between gap-4 px-8">
        <div>
          <h1 className="text-4xl font-black text-white">{user.name}</h1>
          <p className="text-amber-500 font-bold uppercase tracking-widest text-sm flex items-center mt-1">
            <Shield size={16} className="mr-2" />
            {user.role} Member
          </p>
        </div>
        <button className="bg-slate-800 hover:bg-slate-700 text-white px-6 py-2.5 rounded-xl font-bold transition-all border border-slate-700">
          Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8">
        {/* Contact Info */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
          <h3 className="text-lg font-bold text-white mb-4">Contact Details</h3>
          <div className="flex items-center text-slate-400">
            <Mail size={18} className="mr-3 text-amber-500" />
            <span>{user.email}</span>
          </div>
          <div className="flex items-center text-slate-400">
            <Phone size={18} className="mr-3 text-amber-500" />
            <span>{user.phone}</span>
          </div>
          <div className="flex items-center text-slate-400">
            <Calendar size={18} className="mr-3 text-amber-500" />
            <span>Joined {user.joinDate}</span>
          </div>
        </div>

        {/* Dynamic Context Card */}
        {user.role === 'CUSTOMER' && (
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group">
            <Dumbbell className="absolute -right-4 -bottom-4 text-slate-800 w-32 h-32 -rotate-12 group-hover:rotate-0 transition-transform duration-500" />
            <div className="relative z-10">
              <h3 className="text-lg font-bold text-white mb-4">Subscription Plan</h3>
              {subscription ? (
                <div className="space-y-4">
                  <p className="text-2xl font-black text-white">{subscription.planName}</p>
                  <div className="flex items-center text-sm text-slate-400">
                    <Clock size={16} className="mr-2 text-emerald-500" />
                    Valid until {subscription.endDate}
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-4">
                    <div className="bg-emerald-500 h-full w-3/4 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                  </div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-2">Active Status: Stable</p>
                </div>
              ) : (
                <p className="text-slate-500">No active subscription found. Please contact the front desk.</p>
              )}
            </div>
          </div>
        )}

        {user.role === 'WORKER' && (
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Contract Details</h3>
            <div className="space-y-4">
              <div>
                <p className="text-xs text-slate-500 uppercase font-black tracking-widest mb-1">Monthly Base Salary</p>
                <p className="text-2xl font-black text-emerald-400">₹{user.salary?.toLocaleString()}</p>
              </div>
              <p className="text-sm text-slate-400">Payments are initialized on the 1st of every month.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
