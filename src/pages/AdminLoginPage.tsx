import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, ArrowRight, ShieldAlert, KeyRound } from 'lucide-react';
import { useMess } from '../context/MessContext';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAsAdmin } = useMess();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage('Please enter admin email address.');
      return;
    }
    if (!password.trim()) {
      setErrorMessage('Please enter admin password.');
      return;
    }

    const res = await loginAsAdmin(email, password);
    if (res.success) {
      navigate('/admin-dashboard');
    } else {
      setErrorMessage(res.error || 'Admin login failed.');
    }
  };

  const handleQuickAdminLogin = async () => {
    setEmail('admin@messfinding.kolhapur');
    setPassword('admin1234');
    const res = await loginAsAdmin('admin@messfinding.kolhapur', 'admin1234');
    if (res.success) {
      navigate('/admin-dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#171717] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full space-y-8 bg-neutral-900 p-8 rounded-3xl border border-neutral-800 shadow-2xl">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#304FFE] text-white mx-auto flex items-center justify-center font-black shadow-lg shadow-[#304FFE]/30">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFF4E3]">
            Campus Admin Portal
          </h1>
          <p className="text-xs text-neutral-400">
            System administration for Kasba Bawda mess directory listings, distances, and contact verification.
          </p>
        </div>

        {/* Demo Notice */}
        <div className="bg-neutral-800/80 border border-[#304FFE]/40 rounded-2xl p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#304FFE] shrink-0 mt-0.5" />
          <div className="text-xs text-neutral-300 space-y-1">
            <span className="font-bold text-[#6e84ff] block">Frontend Demo Mode</span>
            <p>
              Click quick login below to enter the admin control panel with full privileges to add, edit, or delete any mess.
            </p>
          </div>
        </div>

        {/* 1-Click Admin Button */}
        <button
          type="button"
          onClick={handleQuickAdminLogin}
          className="w-full py-2.5 px-3 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold text-[#6e84ff] rounded-xl border border-neutral-700 flex items-center justify-center gap-2 transition-colors"
        >
          <KeyRound className="w-3.5 h-3.5" />
          <span>1-Click Admin Login (demo)</span>
        </button>

        {/* Error */}
        {errorMessage && (
          <div className="text-xs text-red-400 bg-red-950/50 p-3 rounded-xl border border-red-800 font-medium">
            {errorMessage}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@messfinding.kolhapur"
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-800 border border-neutral-700 focus:border-[#304FFE] text-white rounded-xl text-sm focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Admin Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-800 border border-neutral-700 focus:border-[#304FFE] text-white rounded-xl text-sm focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#304FFE] hover:bg-[#253fce] text-white font-extrabold text-sm transition-all duration-150 flex items-center justify-center gap-2 shadow-lg shadow-[#304FFE]/30 active:scale-95"
          >
            <span>Log In to Admin Panel</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center pt-2">
          <Link
            to="/"
            className="text-xs text-neutral-400 hover:text-white transition-colors"
          >
            ← Back to Public Mess Directory
          </Link>
        </div>

      </div>
    </div>
  );
};
