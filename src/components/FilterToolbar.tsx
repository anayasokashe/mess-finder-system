import React from 'react';
import { RotateCcw, SlidersHorizontal, ArrowUpDown, DollarSign, Users, Award } from 'lucide-react';
import { SortOption } from '../types';

interface FilterToolbarProps {
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  maxBudget: number;
  setMaxBudget: (budget: number) => void;
  selectedCuisine: string;
  setSelectedCuisine: (cuisine: string) => void;
  minSeats: number;
  setMinSeats: (seats: number) => void;
  onReset: () => void;
  matchingCount: number;
  totalCount: number;
}

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  sortBy,
  setSortBy,
  maxBudget,
  setMaxBudget,
  selectedCuisine,
  setSelectedCuisine,
  minSeats,
  setMinSeats,
  onReset,
  matchingCount,
  totalCount,
}) => {
  const cuisineOptions = [
    { label: 'All Cuisines', value: 'all' },
    { label: 'Pure Veg', value: 'pure-veg' },
    { label: 'Veg & Non-Veg', value: 'veg-nonveg' },
    { label: 'Unlimited Thali', value: 'unlimited-thali' },
    { label: 'Kolhapuri Special', value: 'kolhapuri-special' },
  ];

  const seatOptions = [
    { label: 'Any Seats', value: 0 },
    { label: '10+ Seats', value: 10 },
    { label: '15+ Seats', value: 15 },
    { label: '20+ Seats', value: 20 },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-neutral-200/80 mb-8 space-y-5">
      {/* Top Header: Title, Matches Count & Reset */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#F4432D]/10 flex items-center justify-center text-[#F4432D]">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#1B1B1B]">Filter & Sort Messes</h2>
            <p className="text-xs text-[#858585]">
              Showing <span className="font-bold text-[#F4432D] tabular-nums">{matchingCount}</span> of {totalCount} Maharashtrian messes in Kasba Bawda
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-neutral-600 hover:text-[#F4432D] bg-neutral-100 hover:bg-neutral-200/80 rounded-xl transition-colors self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      {/* Row 1: Cuisines & Seats Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        {/* Cuisine Filter Tabs */}
        <div className="md:col-span-8">
          <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
            Cuisine Category
          </label>
          <div className="flex flex-wrap gap-2">
            {cuisineOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedCuisine(opt.value)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-150 ${
                  selectedCuisine === opt.value
                    ? 'bg-[#171717] text-white shadow-sm'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Seats Filter */}
        <div className="md:col-span-4">
          <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#19B58A]" />
            <span>Seats Available</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {seatOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setMinSeats(opt.value)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                  minSeats === opt.value
                    ? 'bg-[#19B58A] text-white'
                    : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: Budget Slider & Sorting Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-3 border-t border-neutral-100 items-end">
        
        {/* Budget Slider */}
        <div className="lg:col-span-6 bg-[#FFF4E3]/50 p-3.5 rounded-xl border border-[#FFF4E3]">
          <div className="flex items-center justify-between text-xs font-bold mb-1.5">
            <span className="text-neutral-700 flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-[#F4432D]" /> Max Monthly Budget:
            </span>
            <span className="text-base font-extrabold text-[#F4432D] tabular-nums">
              ₹{maxBudget.toLocaleString('en-IN')}
            </span>
          </div>
          <input
            type="range"
            min="2000"
            max="5000"
            step="100"
            value={maxBudget}
            onChange={(e) => setMaxBudget(Number(e.target.value))}
            className="w-full accent-[#F4432D] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-neutral-500 font-medium mt-1">
            <span>₹2,000 (Min)</span>
            <span>₹3,500</span>
            <span>₹5,000 (Default Max)</span>
          </div>
        </div>

        {/* Sort Controls */}
        <div className="lg:col-span-6">
          <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#304FFE]" />
            <span>Sort Messes By</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            
            {/* Sort by Rating */}
            <button
              type="button"
              onClick={() => setSortBy('rating')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                sortBy === 'rating'
                  ? 'bg-[#FFD400] text-[#171717] font-bold shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Highest Rating</span>
            </button>

            {/* Sort by Price: Low to High */}
            <button
              type="button"
              onClick={() => setSortBy('price-asc')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                sortBy === 'price-asc'
                  ? 'bg-[#F4432D] text-white font-bold shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              <span>Price: Low-High</span>
            </button>

            {/* Sort by Price: High to Low */}
            <button
              type="button"
              onClick={() => setSortBy('price-desc')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                sortBy === 'price-desc'
                  ? 'bg-[#F4432D] text-white font-bold shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              <span>Price: High-Low</span>
            </button>

            {/* Sort by Distance */}
            <button
              type="button"
              onClick={() => setSortBy('distance')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1 transition-all ${
                sortBy === 'distance'
                  ? 'bg-[#304FFE] text-white font-bold shadow-sm'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              <span>Nearest First</span>
            </button>

          </div>
        </div>

      </div>
    </div>
  );
};
