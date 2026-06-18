import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';

const Profile = () => {
  const { user, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    if (password && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (password && password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    const result = await updateProfile(name, email, password || undefined);
    setLoading(false);

    if (result.success) {
      setMessage('Profile updated successfully!');
      setPassword('');
      setConfirmPassword('');
    } else {
      setError(result.message || 'Failed to update profile');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Account Profile</h1>
        <p className="text-slate-500 text-sm mt-1">Manage your account email, display name, and login credentials.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* User Card */}
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex flex-col items-center justify-center text-center space-y-4 self-start shadow-sm">
          <div className="h-20 w-20 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-3xl font-extrabold shadow-sm">
            {user?.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">{user?.name}</h3>
            <p className="text-xs text-slate-500 mt-0.5">{user?.email}</p>
          </div>
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${
            user?.role === 'admin'
              ? 'bg-amber-500/10 text-amber-600 border border-amber-500/20'
              : 'bg-indigo-50 text-indigo-600 border border-indigo-100'
          }`}>
            <ShieldCheck className="h-3.5 w-3.5" />
            <span className="capitalize">{user?.role} Role</span>
          </span>
        </div>

        {/* Edit Form */}
        <div className="md:col-span-2 glass p-8 rounded-2xl border border-slate-200 bg-white space-y-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-850">Edit Profile Details</h2>

          {message && (
            <div className="bg-emerald-50 border border-emerald-250 p-4 rounded-xl flex items-start gap-3 text-emerald-600 text-sm">
              <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-emerald-500" />
              <span>{message}</span>
            </div>
          )}

          {error && (
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl flex items-start gap-3 text-rose-400 text-sm">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Display Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Display Name</label>
                <div className="relative flex items-center bg-white border border-slate-200 rounded-xl focus-within:border-indigo-500/50 transition-colors">
                  <User className="absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    className="w-full bg-transparent border-0 pl-11 pr-4 py-3 text-slate-800 focus:outline-none focus:ring-0 text-sm"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                <div className="relative flex items-center bg-white border border-slate-200 rounded-xl focus-within:border-indigo-500/50 transition-colors">
                  <Mail className="absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    className="w-full bg-transparent border-0 pl-11 pr-4 py-3 text-slate-800 focus:outline-none focus:ring-0 text-sm"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* New Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">New Password (Optional)</label>
                <div className="relative flex items-center bg-white border border-slate-200 rounded-xl focus-within:border-indigo-500/50 transition-colors">
                  <Lock className="absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    placeholder="Leave blank to keep same"
                    className="w-full bg-transparent border-0 pl-11 pr-4 py-3 text-slate-800 placeholder-slate-450 focus:outline-none focus:ring-0 text-sm"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Confirm New Password</label>
                <div className="relative flex items-center bg-white border border-slate-200 rounded-xl focus-within:border-indigo-500/50 transition-colors">
                  <Lock className="absolute left-3.5 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    placeholder="Confirm password"
                    className="w-full bg-transparent border-0 pl-11 pr-4 py-3 text-slate-800 placeholder-slate-450 focus:outline-none focus:ring-0 text-sm"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-700 text-white font-semibold rounded-xl text-sm transition-all duration-150 shadow-sm"
            >
              {loading ? 'Saving Changes...' : 'Save Profile Changes'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
