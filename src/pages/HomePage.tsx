import React, { useState, useMemo } from 'react';
import { HeroSection } from '../components/HeroSection';
import { FilterToolbar } from '../components/FilterToolbar';
import { MessCard } from '../components/MessCard';
import { useMess } from '../context/MessContext';
import { SortOption } from '../types';
import { Utensils, AlertCircle } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { messes } = useMess();

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const [maxBudget, setMaxBudget] = useState(5000);
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [minSeats, setMinSeats] = useState(0);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSortBy('rating');
    setMaxBudget(5000);
    setSelectedCuisine('all');
    setMinSeats(0);
  };

  const filteredAndSortedMesses = useMemo(() => {
    return messes
      .filter((mess) => {
        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = mess.name.toLowerCase().includes(q);
          const matchAddr = mess.address.toLowerCase().includes(q);
          const matchArea = mess.area.toLowerCase().includes(q);
          const matchSpec = mess.speciality.toLowerCase().includes(q);
          const matchTags = mess.foodTags.some((tag) => tag.toLowerCase().includes(q));
          const matchBadge = mess.promotionalBadge.toLowerCase().includes(q);
          if (!matchName && !matchAddr && !matchArea && !matchSpec && !matchTags && !matchBadge) {
            return false;
          }
        }

        // Budget filter
        if (mess.price !== null) {
          if (mess.price > maxBudget) return false;
        }

        // Cuisine filter
        if (selectedCuisine !== 'all') {
          if (mess.cuisineType !== selectedCuisine) {
            // Also check tags
            const hasTag = mess.foodTags.some((t) =>
              t.toLowerCase().replace(/[^a-z0-9]/g, '').includes(selectedCuisine.replace(/[^a-z0-9]/g, ''))
            );
            if (!hasTag) return false;
          }
        }

        // Seats filter
        if (minSeats > 0) {
          if (mess.seats === null || mess.seats < minSeats) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') {
          const rateA = a.rating ?? -1;
          const rateB = b.rating ?? -1;
          return rateB - rateA;
        }
        if (sortBy === 'price-asc') {
          const priceA = a.price ?? 999999;
          const priceB = b.price ?? 999999;
          return priceA - priceB;
        }
        if (sortBy === 'price-desc') {
          const priceA = a.price ?? -1;
          const priceB = b.price ?? -1;
          return priceB - priceA;
        }
        if (sortBy === 'distance') {
          const distA = a.distanceKm ?? 999999;
          const distB = b.distanceKm ?? 999999;
          return distA - distB;
        }
        return 0;
      });
  }, [messes, searchQuery, sortBy, maxBudget, selectedCuisine, minSeats]);

  const scrollToDiscovery = () => {
    const el = document.getElementById('discovery-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      {/* Dark Hero Section */}
      <HeroSection
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchSubmit={scrollToDiscovery}
        totalMessesCount={messes.length}
      />

      {/* Cream-Coloured Mess Discovery Section (#FFF4E3) */}
      <section
        id="discovery-section"
        className="bg-[#FFF4E3] py-12 lg:py-16 text-[#1B1B1B] transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F4432D] bg-[#F4432D]/10 px-3 py-1 rounded-full">
                KASBA BAWDA CAMPUS MESSES
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1B1B1B] mt-2">
                Explore Available Student Messes
              </h2>
              <p className="text-sm text-[#858585] mt-1 max-w-xl">
                Compare prices, check available seating, view meal schedules, and contact mess owners directly with no broker fees.
              </p>
            </div>
          </div>

          {/* Filter Toolbar */}
          <FilterToolbar
            sortBy={sortBy}
            setSortBy={setSortBy}
            maxBudget={maxBudget}
            setMaxBudget={setMaxBudget}
            selectedCuisine={selectedCuisine}
            setSelectedCuisine={setSelectedCuisine}
            minSeats={minSeats}
            setMinSeats={setMinSeats}
            onReset={handleResetFilters}
            matchingCount={filteredAndSortedMesses.length}
            totalCount={messes.length}
          />

          {/* Mess Cards Grid (3 Columns Desktop, 2 Tablet, 1 Mobile) */}
          {filteredAndSortedMesses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredAndSortedMesses.map((mess) => (
                <MessCard key={mess.id} mess={mess} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center max-w-xl mx-auto border border-neutral-200/80 shadow-sm space-y-4">
              <div className="w-16 h-16 rounded-full bg-orange-100 text-[#F4432D] mx-auto flex items-center justify-center">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-[#1B1B1B]">No matching messes found</h3>
              <p className="text-sm text-neutral-500">
                Try adjusting your budget slider, changing the cuisine category, or resetting your search query.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-[#F4432D] text-white font-bold rounded-xl text-sm shadow hover:bg-[#de3722] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}

        </div>
      </section>
    </div>
  );
};
