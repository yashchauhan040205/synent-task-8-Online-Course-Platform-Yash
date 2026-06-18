import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { CreditCard, IndianRupee, RefreshCw, FileText, Search } from 'lucide-react';

const ManageEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/enrollments');
      if (res.data.success) {
        setEnrollments(res.data.enrollments);
      }
    } catch (err) {
      setError('Failed to fetch enrollment transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const filteredEnrollments = enrollments.filter((item) => {
    const studentName = item.userId?.name?.toLowerCase() || '';
    const studentEmail = item.userId?.email?.toLowerCase() || '';
    const courseTitle = item.courseId?.title?.toLowerCase() || '';
    const paymentId = item.paymentId?.toLowerCase() || '';
    const query = searchQuery.toLowerCase();

    return (
      studentName.includes(query) ||
      studentEmail.includes(query) ||
      courseTitle.includes(query) ||
      paymentId.includes(query)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 bg-slate-50">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <CreditCard className="h-8 w-8 text-indigo-650" /> Manage Enrollments
          </h1>
          <p className="text-slate-500 text-sm mt-1">Audit purchase records, transaction invoice sums, and enrolled course history.</p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={fetchEnrollments}
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-500 hover:text-slate-950 transition-colors shadow-sm"
            title="Refresh database"
          >
            <RefreshCw className="h-5 w-5" />
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl text-rose-600 text-sm">
          <span>{error}</span>
        </div>
      )}

      {/* Filter and Search */}
      <div className="relative max-w-md bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex items-center focus-within:border-indigo-500/50 transition-colors shadow-sm">
        <Search className="h-4 w-4 text-slate-400 mr-2" />
        <input
          type="text"
          placeholder="Filter by student name, email, course or payment id..."
          className="w-full bg-transparent border-0 p-0 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0 text-sm"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Main Database Table */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600"></div>
        </div>
      ) : filteredEnrollments.length === 0 ? (
        <div className="glass p-12 text-center rounded-2xl border border-slate-200 bg-white shadow-sm">
          <FileText className="h-10 w-10 text-slate-400 mx-auto mb-4" />
          <h3 className="text-base font-bold text-slate-800 font-sans">No enrollments recorded</h3>
          <p className="text-slate-500 text-sm mt-1">No transactions fit your search filters.</p>
        </div>
      ) : (
        <div className="glass rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-bold text-slate-500 uppercase bg-slate-50/50">
                  <th className="px-6 py-4">Transaction / Time</th>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">Course</th>
                  <th className="px-6 py-4">Paid Amount</th>
                  <th className="px-6 py-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredEnrollments.map((item) => (
                  <tr key={item._id} className="text-slate-600 hover:bg-slate-50/20">
                    <td className="px-6 py-4">
                      <div className="text-xs text-slate-500 font-mono tracking-wider">{item.paymentId}</div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {new Date(item.createdAt).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-800">{item.userId?.name || 'Deleted Student'}</div>
                      <div className="text-xs text-slate-500">{item.userId?.email || 'N/A'}</div>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-700 max-w-[220px] truncate">
                      {item.courseId?.title || 'Deleted Course'}
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-800">
                      <div className="flex items-center">
                        <IndianRupee className="h-3.5 w-3.5 text-indigo-500" />
                        <span>{item.amount}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        item.status === 'completed'
                          ? 'bg-emerald-50 border-emerald-250 text-emerald-700'
                          : 'bg-rose-50 border-rose-250 text-rose-700'
                      }`}>
                        {item.status}
                      </span>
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

export default ManageEnrollments;
