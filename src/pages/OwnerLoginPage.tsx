import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Eye, EyeOff, Lock, Mail, ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { useMess } from '../context/MessContext';

export const OwnerLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAsOwner, messes } = useMess();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMessage('Please enter your owner email address.');
      return;
    }
    if (!password.trim()) {
      setErrorMessage('Please enter your password.');
      return;
    }
    if (password.length < 4) {
      setErrorMessage('Password must be at least 4 characters for demo mode.');
      return;
    }

    const res = await loginAsOwner(email, password);
    if (res.success) {
      navigate('/owner-dashboard');
    } else {
      setErrorMessage(res.error || 'Authentication failed.');
    }
  };

  const handleQuickDemoLogin = async (messId: string) => {
    const targetMess = messes.find((m) => m.id === messId);
    if (targetMess && targetMess.assignedOwnerEmail) {
      setEmail(targetMess.assignedOwnerEmail);
      setPassword('demo1234');
      const res = await loginAsOwner(targetMess.assignedOwnerEmail, 'demo1234');
      if (res.success) {
        navigate('/owner-dashboard');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#171717] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full space-y-8 bg-neutral-900 p-8 rounded-3xl border border-neutral-800 shadow-2xl">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#FFD400] text-[#171717] mx-auto flex items-center justify-center font-black shadow-lg shadow-[#FFD400]/20">
            <User className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#FFF4E3]">
            Mess Owner Login
          </h1>
          <p className="text-xs text-neutral-400">
            Manage your daily mess menu, seating capacity, price, and student inquiries.
          </p>
        </div>

        {/* Demo Notice */}
        <div className="bg-neutral-800/80 border border-[#FFD400]/30 rounded-2xl p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#FFD400] shrink-0 mt-0.5" />
          <div className="text-xs text-neutral-300 space-y-1">
            <span className="font-bold text-[#FFD400] block">Frontend Demo Authentication</span>
            <p>
              Simulated frontend mode. Choose an owner account below or enter any demo email to log in and test mess editing features.
            </p>
          </div>
        </div>

        {/* Quick Demo Selectors */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#FFD400]" /> 1-Click Demo Owner Accounts:
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('annapurna-mess')}
              className="p-2 text-left bg-neutral-800 hover:bg-neutral-700 text-xs text-[#FFF4E3] rounded-xl border border-neutral-700 transition-colors"
            >
              <strong className="block text-[#FFD400]">Annapurna Mess</strong>
              <span className="text-[10px] text-neutral-400">annapurna@mess.com</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('randive-mess')}
              className="p-2 text-left bg-neutral-800 hover:bg-neutral-700 text-xs text-[#FFF4E3] rounded-xl border border-neutral-700 transition-colors"
            >
              <strong className="block text-[#FFD400]">Randive Mess</strong>
              <span className="text-[10px] text-neutral-400">randive@mess.com</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('on-the-way-mess')}
              className="p-2 text-left bg-neutral-800 hover:bg-neutral-700 text-xs text-[#FFF4E3] rounded-xl border border-neutral-700 transition-colors"
            >
              <strong className="block text-[#304FFE]">On The Way Mess</strong>
              <span className="text-[10px] text-neutral-400">ontheway@mess.com</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('pingale-mess')}
              className="p-2 text-left bg-neutral-800 hover:bg-neutral-700 text-xs text-[#FFF4E3] rounded-xl border border-neutral-700 transition-colors"
            >
              <strong className="block text-[#19B58A]">Pingale Mess</strong>
              <span className="text-[10px] text-neutral-400">pingale@mess.com</span>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {errorMessage && (
          <div className="text-xs text-red-400 bg-red-950/50 p-3 rounded-xl border border-red-800 font-medium">
            {errorMessage}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Owner Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@mess.com"
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-800 border border-neutral-700 focus:border-[#FFD400] text-white rounded-xl text-sm focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (e.g. demo1234)"
                className="w-full pl-10 pr-10 py-2.5 bg-neutral-800 border border-neutral-700 focus:border-[#FFD400] text-white rounded-xl text-sm focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-neutral-400 hover:text-white"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-[#FFD400] hover:bg-[#ffe142] text-[#171717] font-extrabold text-sm transition-all duration-150 flex items-center justify-center gap-2 shadow-lg shadow-[#FFD400]/20 active:scale-95"
          >
            <span>Log In to Owner Dashboard</span>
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
