import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft, UtensilsCrossed } from 'lucide-react';
import { useMess } from '../context/MessContext';
import { MessCard } from '../components/MessCard';

export const SavedPage: React.FC = () => {
  const { messes, savedIds } = useMess();

  const savedMesses = messes.filter((m) => savedIds.includes(m.id));

  return (
    <div className="min-h-screen bg-[#FFF4E3] text-[#1B1B1B] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-orange-200/60 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#F4432D] flex items-center justify-center text-white shadow-md shadow-[#F4432D]/30">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1B1B1B]">
                Saved Favourites
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500">
                You have saved <strong className="text-[#F4432D]">{savedMesses.length}</strong> messes to your personal list.
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-[#F4432D] text-white text-xs font-bold transition-colors shadow-sm self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Discover More Messes</span>
          </Link>
        </div>

        {/* Content */}
        {savedMesses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {savedMesses.map((mess) => (
              <MessCard key={mess.id} mess={mess} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 sm:p-16 text-center max-w-xl mx-auto border border-neutral-200 shadow-sm space-y-5">
            <div className="w-20 h-20 rounded-full bg-rose-50 text-[#F4432D] mx-auto flex items-center justify-center">
              <Heart className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-[#1B1B1B]">
                No saved messes yet. Explore and save your favourite messes!
              </h2>
              <p className="text-xs sm:text-sm text-neutral-500 max-w-md mx-auto">
                Click the heart icon on any mess card in Kasba Bawda to save it here for quick access later.
              </p>
            </div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#F4432D] hover:bg-[#de3722] text-white text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-md shadow-[#F4432D]/30"
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>Explore Messes Now</span>
            </Link>
          </div>
        )}

      </div>
    </div>
  );
};
