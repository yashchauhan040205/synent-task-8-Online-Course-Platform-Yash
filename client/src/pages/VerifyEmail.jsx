import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { CheckCircle2, ShieldX, RefreshCw } from 'lucide-react';

const VerifyEmail = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('verifying');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const res = await api.get(`/auth/verify-email/${token}`);
        if (res.data.success) {
          setStatus('success');
          setMessage(res.data.message || 'Your email has been verified successfully!');
          setTimeout(() => {
            navigate('/login');
          }, 3000);
        }
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.message || 'Invalid or expired email verification link.');
      }
    };

    verifyToken();
  }, [token, navigate]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative bg-slate-50">
      <div className="glass max-w-md w-full p-8 rounded-2xl border border-slate-200 shadow-md relative z-10 text-center space-y-6">
        {status === 'verifying' && (
          <div className="space-y-4">
            <RefreshCw className="h-12 w-12 text-indigo-600 animate-spin mx-auto" />
            <h2 className="text-xl font-bold text-slate-800">Verifying Email...</h2>
            <p className="text-slate-500 text-sm">Please wait while we confirm your email address verification token.</p>
          </div>
        )}

        {status === 'success' && (
          <div className="space-y-4">
            <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto" />
            <h2 className="text-xl font-bold text-slate-800">Verification Complete!</h2>
            <p className="text-slate-600 text-sm">{message}</p>
            <p className="text-slate-400 text-xs mt-2">Redirecting you to login screen in a few seconds...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="space-y-4">
            <ShieldX className="h-12 w-12 text-rose-500 mx-auto" />
            <h2 className="text-xl font-bold text-slate-800">Verification Failed</h2>
            <p className="text-rose-600 text-sm">{message}</p>
            <div className="pt-4">
              <Link to="/login" className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold transition-colors shadow-sm">
                Back to Sign In
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VerifyEmail;
