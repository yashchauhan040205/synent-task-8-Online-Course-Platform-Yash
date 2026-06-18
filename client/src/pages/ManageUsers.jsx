import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Users, Shield, CheckCircle, XCircle, RefreshCw } from 'lucide-react';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/users');
      if (res.data.success) {
        setUsers(res.data.users);
      }
    } catch (err) {
      setError('Failed to fetch user directory');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleToggle = async (userId, currentRole) => {
    const nextRole = currentRole === 'admin' ? 'user' : 'admin';
    if (!window.confirm(`Are you sure you want to change this user role to "${nextRole}"?`)) return;

    try {
      const res = await api.put(`/admin/users/${userId}`, { role: nextRole });
      if (res.data.success) {
        fetchUsers();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to toggle user role');
    }
  };

  const handleVerifyToggle = async (userId, currentVerifiedStatus) => {
    const nextStatus = !currentVerifiedStatus;
    try {
      const res = await api.put(`/admin/users/${userId}`, { isVerified: nextStatus });
      if (res.data.success) {
        fetchUsers();
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update email verification status');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header */}
      <div className="border-b border-slate-900 pb-6 flex justify-between items-center gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <Users className="h-8 w-8 text-violet-400" /> Manage Users
          </h1>
          <p className="text-slate-400 text-sm mt-1">Review student profiles, toggle administrator access, or verify account emails.</p>
        </div>

        <button
          onClick={fetchUsers}
          className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
          title="Refresh table"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>

      {error && (
        <div className="bg-rose-950/30 border border-rose-900/50 p-4 rounded-xl text-rose-400 text-sm">
          <span>{error}</span>
        </div>
      )}

      {/* Main Database Table */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-violet-500"></div>
        </div>
      ) : users.length === 0 ? (
        <p className="text-slate-500 text-center py-10">No users found in directory.</p>
      ) : (
        <div className="glass rounded-2xl border border-slate-900 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-900 text-xs font-semibold text-slate-400 uppercase bg-slate-900/30">
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Email Verified</th>
                  <th className="px-6 py-4">Joined Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/40 text-sm">
                {users.map((item) => (
                  <tr key={item._id} className="text-slate-300 hover:bg-slate-900/10">
                    <td className="px-6 py-4 font-bold text-white">{item.name}</td>
                    <td className="px-6 py-4">{item.email}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${item.role === 'admin'
                          ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          : 'bg-slate-800 text-slate-400'
                        }`}>
                        {item.role === 'admin' && <Shield className="h-3 w-3" />}
                        <span className="capitalize">{item.role}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleVerifyToggle(item._id, item.isVerified)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold hover:underline ${item.isVerified ? 'text-emerald-400' : 'text-slate-500'
                          }`}
                      >
                        {item.isVerified ? (
                          <>
                            <CheckCircle className="h-4 w-4" /> Verified
                          </>
                        ) : (
                          <>
                            <XCircle className="h-4 w-4" /> Unverified
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-6 py-4 text-xs font-mono text-slate-500">
                      {new Date(item.createdAt).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleRoleToggle(item._id, item.role)}
                        className="text-xs font-semibold text-violet-400 hover:text-violet-300 hover:underline"
                      >
                        Toggle Role
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
