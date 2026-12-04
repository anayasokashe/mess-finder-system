import React from 'react';
import { Search, MapPin, Sparkles, TrendingUp, Star, Scale } from 'lucide-react';

interface HeroSectionProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearchSubmit: () => void;
  totalMessesCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  totalMessesCount,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section className="bg-[#171717] text-white pt-10 pb-16 lg:pt-16 lg:pb-20 border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading & Search */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-800/90 border border-neutral-700 text-[#FFD400] text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#FFD400]" />
              <span>FOR COLLEGE STUDENTS</span>
              <span className="text-neutral-500">|</span>
              <span className="text-neutral-300 font-medium normal-case flex items-center gap-1">
                <MapPin className="w-3 h-3 text-[#F4432D]" /> Kasba Bawda, Kolhapur
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15]">
              <span className="text-[#FFF4E3] block">Find a mess that</span>
              <span className="font-serif-italic text-[#F4432D] block mt-1">feels like home.</span>
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-[#858585] max-w-xl leading-relaxed">
              Discover nearby messes with full menu, pricing, timings, and honest student reviews — all in one place. Stop eating bad food.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSubmit} className="pt-2 max-w-xl">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center bg-neutral-900 border-2 border-neutral-700 focus-within:border-[#F4432D] rounded-2xl p-2 transition-all duration-200 shadow-xl">
                <div className="flex items-center flex-1 px-3 py-2">
                  <Search className="w-5 h-5 text-neutral-400 mr-3 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, area, or cuisine..."
                    className="w-full bg-transparent text-[#FFF4E3] placeholder-neutral-500 text-sm sm:text-base focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-neutral-400 hover:text-white px-2 py-1 rounded"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  className="mt-2 sm:mt-0 px-6 py-3 bg-[#F4432D] hover:bg-[#de3722] text-white font-bold rounded-xl transition-all duration-150 shadow-md shadow-[#F4432D]/30 text-sm whitespace-nowrap active:scale-95"
                >
                  Search Messes
                </button>
              </div>

              {/* Quick tags */}
              <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-neutral-400">
                <span className="text-neutral-500">Popular:</span>
                {['Unlimited Thali', 'Bhakri Special', 'Kolhapuri Rassa', 'Pithla Bhakri', 'Budget Friendly'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSearchQuery(tag)}
                    className="hover:text-[#FFD400] underline decoration-neutral-700 underline-offset-4 hover:decoration-[#FFD400] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </form>
          </div>

          {/* Right Column: 4 Colourful Stat Cards (2x2 Grid) */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              
              {/* Card 1: Red-orange (#F4432D) */}
              <div className="bg-[#F4432D] text-white p-6 rounded-2xl shadow-xl transform transition-transform hover:-translate-y-1 duration-200 flex flex-col justify-between h-44">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
                    {totalMessesCount}+ Messes
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-white/90 mt-1">
                    Maharashtrian near campus.
                  </p>
                </div>
              </div>

              {/* Card 2: Green (#19B58A) */}
              <div className="bg-[#19B58A] text-white p-6 rounded-2xl shadow-xl transform transition-transform hover:-translate-y-1 duration-200 flex flex-col justify-between h-44">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <span className="text-lg font-black">₹</span>
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full">
                    Best Rate
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums">
                    ₹2,300+
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-white/90 mt-1">
                    Starting monthly.
                  </p>
                </div>
              </div>

              {/* Card 3: Yellow (#FFD400 with dark text #171717) */}
              <div className="bg-[#FFD400] text-[#171717] p-6 rounded-2xl shadow-xl transform transition-transform hover:-translate-y-1 duration-200 flex flex-col justify-between h-44">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-black/10 flex items-center justify-center">
                    <Star className="w-5 h-5 text-[#171717] fill-current" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-black/10 px-2 py-0.5 rounded-full">
                    Real Reviews
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black tracking-tight tabular-nums">
                    4.2 Avg
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#171717]/80 mt-1">
                    Student rating.
                  </p>
                </div>
              </div>

              {/* Card 4: Blue (#304FFE) */}
              <div className="bg-[#304FFE] text-white p-6 rounded-2xl shadow-xl transform transition-transform hover:-translate-y-1 duration-200 flex flex-col justify-between h-44">
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <Scale className="w-5 h-5 text-white" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full">
                    Feature
                  </span>
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    Compare
                  </div>
                  <p className="text-xs sm:text-sm font-medium text-white/90 mt-1">
                    Side-by-side messes.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
