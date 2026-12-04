import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, MapPin, Heart, ShieldCheck, User } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#171717] text-neutral-400 border-t border-neutral-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-neutral-800">
          
          {/* Brand & Mission */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#F4432D] flex items-center justify-center text-white">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-[#FFF4E3]">
                Mess Finding System
              </span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-md leading-relaxed">
              Dedicated student mess directory serving college students, hostellers, and day scholars across Kasba Bawda, Kolhapur. Discover authentic Maharashtrian meals, compare menus, and connect directly with mess owners.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#FFD400]">
              <MapPin className="w-4 h-4 text-[#F4432D]" />
              <span>Kasba Bawda, Kolhapur, Maharashtra 416006</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFF4E3]">Student Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/" className="hover:text-[#F4432D] transition-colors">
                  Discover All Messes
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-[#304FFE] transition-colors">
                  Compare Up to 3 Messes
                </Link>
              </li>
              <li>
                <Link to="/saved" className="hover:text-[#19B58A] transition-colors">
                  Saved Favourites
                </Link>
              </li>
            </ul>
          </div>

          {/* Owner & Admin Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#FFF4E3]">Portals & Management</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/owner-login" className="flex items-center gap-1.5 hover:text-[#FFD400] transition-colors">
                  <User className="w-3.5 h-3.5" />
                  <span>Mess Owner Login</span>
                </Link>
              </li>
              <li>
                <Link to="/admin-login" className="flex items-center gap-1.5 hover:text-[#304FFE] transition-colors">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Campus Admin Login</span>
                </Link>
              </li>
              <li className="pt-2 text-[11px] text-neutral-500">
                <span>Kolhapur Student Initiative</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Mess Finding System. Built for Kasba Bawda College Community.</p>
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-[#F4432D] fill-current" />
            <span>for authentic Kolhapuri food lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
