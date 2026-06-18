import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { Shield, BookOpen, Users, IndianRupee, CreditCard, ChevronRight, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, totalCourses: 0, totalEnrollments: 0, totalRevenue: 0 });
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/stats');
        if (res.data.success) {
          setStats(res.data.stats);
          setRecentEnrollments(res.data.recentEnrollments);
        }
      } catch (err) {
        console.error('Error fetching admin statistics:', err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <Shield className="text-indigo-600 h-8 w-8" /> Admin Panel
          </h1>
          <p className="text-slate-500 text-sm mt-1">Platform-wide analytics, course administration, and user management.</p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/courses"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors shadow-sm"
          >
            Manage Courses
          </Link>
          <Link
            to="/admin/users"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-655 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-sm"
          >
            Manage Users
          </Link>
          <Link
            to="/admin/enrollments"
            className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-655 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-sm"
          >
            Manage Enrollments
          </Link>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Total Revenue */}
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex items-center gap-4 shadow-sm">
          <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100">
            <IndianRupee className="h-6 w-6 text-emerald-600" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Sales</span>
            <h3 className="text-xl font-black text-slate-800 mt-0.5">₹{stats.totalRevenue}</h3>
          </div>
        </div>

        {/* Total Enrollments */}
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex items-center gap-4 shadow-sm">
          <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
            <CreditCard className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Orders</span>
            <h3 className="text-xl font-black text-slate-800 mt-0.5">{stats.totalEnrollments}</h3>
          </div>
        </div>

        {/* Total Courses */}
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex items-center gap-4 shadow-sm">
          <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
            <BookOpen className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Active Courses</span>
            <h3 className="text-xl font-black text-slate-800 mt-0.5">{stats.totalCourses}</h3>
          </div>
        </div>

        {/* Total Users */}
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex items-center gap-4 shadow-sm">
          <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-100">
            <Users className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Registered</span>
            <h3 className="text-xl font-black text-slate-800 mt-0.5">{stats.totalUsers}</h3>
          </div>
        </div>
      </section>

      {/* Activity Logs & Recent sales */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent purchases Table */}
        <div className="lg:col-span-2 glass p-6 rounded-2xl border border-slate-200 bg-white space-y-6 shadow-sm">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Activity className="h-5 w-5 text-indigo-600" />
            <h2 className="text-base font-bold text-slate-800">Recent Transactions</h2>
          </div>

          {recentEnrollments.length === 0 ? (
            <p className="text-slate-400 text-sm py-4 text-center">No purchases recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                    <th className="pb-3">Student</th>
                    <th className="pb-3">Course Purchased</th>
                    <th className="pb-3">Paid Amount</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {recentEnrollments.map((enr) => (
                    <tr key={enr._id} className="text-slate-600">
                      <td className="py-3.5">
                        <div className="font-bold text-slate-800">{enr.userId?.name || 'Deleted User'}</div>
                        <div className="text-xs text-slate-400">{enr.userId?.email || 'N/A'}</div>
                      </td>
                      <td className="py-3.5 max-w-[200px] truncate text-slate-700 font-semibold">{enr.courseId?.title || 'Deleted Course'}</td>
                      <td className="py-3.5 font-bold text-slate-850">₹{enr.amount}</td>
                      <td className="py-3.5">
                        <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 font-semibold">
                          Completed
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Quick stats list */}
        <div className="glass p-6 rounded-2xl border border-slate-200 bg-white flex flex-col justify-between space-y-6 shadow-sm">
          <div>
            <h3 className="text-base font-bold text-slate-800 mb-1">Administrative Utilities</h3>
            <p className="text-slate-500 text-xs leading-relaxed">Review quick navigation shortcuts to inspect databases.</p>
          </div>

          <div className="space-y-3">
            <Link
              to="/admin/courses"
              className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-655 hover:text-slate-900 hover:border-slate-300 transition-colors"
            >
              <span>Add / Edit Course Catalog</span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </Link>
            <Link
              to="/admin/users"
              className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-655 hover:text-slate-900 hover:border-slate-300 transition-colors"
            >
              <span>View User Role Database</span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </Link>
            <Link
              to="/admin/enrollments"
              className="flex justify-between items-center p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-655 hover:text-slate-900 hover:border-slate-300 transition-colors"
            >
              <span>Audit Invoice Payments</span>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;
