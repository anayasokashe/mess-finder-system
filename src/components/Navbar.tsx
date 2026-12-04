import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { UtensilsCrossed, Heart, Scale, User, ShieldCheck, Menu, X, LogOut } from 'lucide-react';
import { useMess } from '../context/MessContext';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { savedIds, compareIds, user, logout } = useMess();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-[#171717] border-b border-neutral-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Brand & Tagline */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="w-11 h-11 rounded-xl bg-[#F4432D] flex items-center justify-center text-white shadow-lg shadow-[#F4432D]/30 group-hover:scale-105 transition-transform duration-200">
              <UtensilsCrossed className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#FFF4E3] group-hover:text-white transition-colors">
                Mess Finding System
              </span>
              <span className="text-[10px] sm:text-xs font-semibold tracking-wider text-[#FFD400] uppercase">
                FIND YOUR DAILY MEAL, SORTED.
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-2 lg:gap-3">
            {/* Discover */}
            <Link
              to="/"
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive('/')
                  ? 'bg-[#F4432D] text-white shadow-md shadow-[#F4432D]/30'
                  : 'text-[#FFF4E3] hover:text-[#F4432D] hover:bg-neutral-800/80'
              }`}
            >
              Discover
            </Link>

            {/* Compare */}
            <Link
              to="/compare"
              className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-200 ${
                isActive('/compare')
                  ? 'bg-[#304FFE] text-white shadow-md shadow-[#304FFE]/30'
                  : 'text-[#FFF4E3] hover:text-[#304FFE] hover:bg-neutral-800/80'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>Compare</span>
              {compareIds.length > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold bg-[#FFD400] text-[#171717] rounded-full">
                  {compareIds.length}
                </span>
              )}
            </Link>

            {/* Saved */}
            <Link
              to="/saved"
              className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all duration-200 ${
                isActive('/saved')
                  ? 'bg-[#19B58A] text-white shadow-md shadow-[#19B58A]/30'
                  : 'text-[#FFF4E3] hover:text-[#19B58A] hover:bg-neutral-800/80'
              }`}
            >
              <Heart className={`w-4 h-4 ${savedIds.length > 0 ? 'fill-current text-[#F4432D]' : ''}`} />
              <span>Saved</span>
              {savedIds.length > 0 && (
                <span className="ml-0.5 inline-flex items-center justify-center px-2 py-0.5 text-xs font-bold bg-[#F4432D] text-white rounded-full">
                  {savedIds.length}
                </span>
              )}
            </Link>

            <div className="h-6 w-px bg-neutral-800 mx-1"></div>

            {/* Owner Section */}
            {user?.role === 'owner' ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/owner-dashboard"
                  className="px-3.5 py-2 rounded-xl text-sm font-semibold bg-[#FFD400] text-[#171717] hover:bg-[#ffe142] transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <User className="w-4 h-4" />
                  <span>My Mess</span>
                </Link>
                <button
                  onClick={logout}
                  title="Logout"
                  className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/owner-login"
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-all duration-200 ${
                  isActive('/owner-login')
                    ? 'bg-[#FFD400] text-[#171717]'
                    : 'text-[#FFD400] border border-[#FFD400]/40 hover:bg-[#FFD400] hover:text-[#171717]'
                }`}
              >
                <User className="w-4 h-4" />
                <span>Owner Login</span>
              </Link>
            )}

            {/* Admin Section */}
            {user?.role === 'admin' ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/admin-dashboard"
                  className="px-3.5 py-2 rounded-xl text-sm font-semibold bg-[#304FFE] text-white hover:bg-[#435ffe] transition-colors flex items-center gap-1.5 shadow-sm"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin Panel</span>
                </Link>
                <button
                  onClick={logout}
                  title="Logout"
                  className="p-2 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/admin-login"
                className={`px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-all duration-200 ${
                  isActive('/admin-login')
                    ? 'bg-[#304FFE] text-white'
                    : 'text-[#6e84ff] border border-[#304FFE]/40 hover:bg-[#304FFE] hover:text-white'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Login</span>
              </Link>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-neutral-300 hover:text-white hover:bg-neutral-800 focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#171717] border-b border-neutral-800 px-4 pt-2 pb-6 space-y-2.5">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-4 py-2.5 rounded-xl text-base font-semibold ${
              isActive('/') ? 'bg-[#F4432D] text-white' : 'text-[#FFF4E3] hover:bg-neutral-800'
            }`}
          >
            Discover
          </Link>
          <Link
            to="/compare"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-base font-semibold ${
              isActive('/compare') ? 'bg-[#304FFE] text-white' : 'text-[#FFF4E3] hover:bg-neutral-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4" />
              <span>Compare Messes</span>
            </div>
            {compareIds.length > 0 && (
              <span className="px-2 py-0.5 text-xs font-bold bg-[#FFD400] text-[#171717] rounded-full">
                {compareIds.length}
              </span>
            )}
          </Link>
          <Link
            to="/saved"
            onClick={() => setMobileMenuOpen(false)}
            className={`flex items-center justify-between px-4 py-2.5 rounded-xl text-base font-semibold ${
              isActive('/saved') ? 'bg-[#19B58A] text-white' : 'text-[#FFF4E3] hover:bg-neutral-800'
            }`}
          >
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 fill-current text-[#F4432D]" />
              <span>Saved Messes</span>
            </div>
            {savedIds.length > 0 && (
              <span className="px-2 py-0.5 text-xs font-bold bg-[#F4432D] text-white rounded-full">
                {savedIds.length}
              </span>
            )}
          </Link>

          <div className="border-t border-neutral-800 pt-3 space-y-2">
            {user?.role === 'owner' ? (
              <div className="flex items-center justify-between bg-neutral-800/80 p-3 rounded-xl">
                <Link
                  to="/owner-dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-bold text-[#FFD400] text-sm flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  <span>My Mess Dashboard</span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-red-400 font-semibold px-2 py-1 rounded bg-red-950/40"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/owner-login"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center px-4 py-2.5 rounded-xl text-sm font-bold text-[#171717] bg-[#FFD400] hover:bg-[#ffe142]"
              >
                Owner Login
              </Link>
            )}

            {user?.role === 'admin' ? (
              <div className="flex items-center justify-between bg-neutral-800/80 p-3 rounded-xl">
                <Link
                  to="/admin-dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-bold text-[#304FFE] text-sm flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin Panel</span>
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-red-400 font-semibold px-2 py-1 rounded bg-red-950/40"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/admin-login"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-[#304FFE] hover:bg-[#435ffe]"
              >
                Admin Login
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
