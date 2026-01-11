
import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit2, Power, MoreVertical, X } from 'lucide-react';
import { api } from '../services/mockApi';
import { User, UserRole } from '../types';

export const Users: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: UserRole.CUSTOMER,
    salary: 0
  });

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await api.getUsers();
    setUsers(data);
    setLoading(false);
  };

  const handleCreateOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      await api.updateUser(editingUser.id, formData);
    } else {
      await api.createUser({ ...formData, joinDate: new Date().toISOString().split('T')[0] });
    }
    loadUsers();
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingUser(null);
    setFormData({ name: '', email: '', phone: '', role: UserRole.CUSTOMER, salary: 0 });
  };

  const openEditModal = (user: User) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      salary: user.salary || 0
    });
    setShowModal(true);
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">Registry</h1>
          <p className="text-slate-400">Manage admins, staff, and athletes</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-6 py-2.5 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all shadow-lg shadow-amber-500/20"
        >
          <Plus size={20} />
          <span>New Entry</span>
        </button>
      </div>

      <div className="flex items-center space-x-4 bg-slate-900 border border-slate-800 p-2 rounded-xl focus-within:border-amber-500 transition-all">
        <Search className="text-slate-500 ml-2" size={20} />
        <input 
          type="text" 
          placeholder="Search by name or email..." 
          className="bg-transparent border-none text-white focus:ring-0 flex-1 py-2"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-800/50 border-b border-slate-800">
                <th className="px-6 py-4 text-slate-400 text-sm font-semibold uppercase tracking-wider">Member</th>
                <th className="px-6 py-4 text-slate-400 text-sm font-semibold uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-slate-400 text-sm font-semibold uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-slate-400 text-sm font-semibold uppercase tracking-wider">Join Date</th>
                <th className="px-6 py-4 text-slate-400 text-sm font-semibold uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-amber-500 font-bold border border-slate-700">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{user.name}</p>
                        <p className="text-slate-400 text-sm">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase ${
                      user.role === UserRole.ADMIN ? 'bg-indigo-500/10 text-indigo-400' :
                      user.role === UserRole.WORKER ? 'bg-blue-500/10 text-blue-400' :
                      'bg-emerald-500/10 text-emerald-400'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${user.isActive ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-600'}`}></div>
                      <span className="text-sm text-slate-300">{user.isActive ? 'Active' : 'Deactivated'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-sm">{user.joinDate}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => openEditModal(user)}
                        className="p-2 text-slate-400 hover:text-amber-500 hover:bg-amber-500/10 rounded-lg transition-all"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all">
                        <Power size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Overlay */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">{editingUser ? 'Update Profile' : 'New Enrollment'}</h3>
              <button onClick={closeModal} className="text-slate-400 hover:text-white"><X size={24} /></button>
            </div>
            <form onSubmit={handleCreateOrUpdate} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                  <input 
                    type="email" 
                    required 
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none"
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">Phone</label>
                  <input 
                    type="tel" 
                    required 
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-1">System Role</label>
                  <select 
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none"
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value as UserRole})}
                  >
                    <option value={UserRole.CUSTOMER}>Athlete (Customer)</option>
                    <option value={UserRole.WORKER}>Staff (Worker)</option>
                    <option value={UserRole.ADMIN}>Command (Admin)</option>
                  </select>
                </div>
                {formData.role === UserRole.WORKER && (
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-1">Monthly Salary (₹)</label>
                    <input 
                      type="number" 
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2 text-white focus:ring-2 focus:ring-amber-500 outline-none"
                      value={formData.salary}
                      onChange={e => setFormData({...formData, salary: parseInt(e.target.value)})}
                    />
                  </div>
                )}
              </div>
              <div className="pt-4 flex justify-end space-x-3">
                <button 
                  type="button"
                  onClick={closeModal} 
                  className="px-6 py-2 rounded-xl text-slate-400 hover:bg-slate-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-amber-500 text-slate-900 font-bold hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
                >
                  {editingUser ? 'Commit Changes' : 'Initialize Record'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
