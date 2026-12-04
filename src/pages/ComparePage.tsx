import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Trash2, ArrowLeft, Star, Users, Phone, MapPin, Check, Plus, AlertCircle, Award } from 'lucide-react';
import { useMess } from '../context/MessContext';

export const ComparePage: React.FC = () => {
  const { messes, compareIds, removeFromCompare, clearCompare } = useMess();

  const comparedMesses = messes.filter((m) => compareIds.includes(m.id));

  // Determine highlights among compared messes
  const validPrices = comparedMesses
    .map((m) => m.price)
    .filter((p): p is number => p !== null && p > 0);
  const lowestPrice = validPrices.length > 0 ? Math.min(...validPrices) : null;

  const validRatings = comparedMesses
    .map((m) => m.rating)
    .filter((r): r is number => r !== null && r > 0);
  const highestRating = validRatings.length > 0 ? Math.max(...validRatings) : null;

  const validSeats = comparedMesses
    .map((m) => m.seats)
    .filter((s): s is number => s !== null && s > 0);
  const mostSeats = validSeats.length > 0 ? Math.max(...validSeats) : null;

  if (comparedMesses.length === 0) {
    return (
      <div className="min-h-screen bg-[#FFF4E3] py-20 px-4">
        <div className="max-w-lg mx-auto bg-white rounded-3xl p-10 text-center shadow-sm border border-neutral-200/80 space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-[#304FFE]/10 text-[#304FFE] mx-auto flex items-center justify-center">
            <Scale className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#1B1B1B]">No messes in comparison</h2>
          <p className="text-sm text-neutral-500">
            Compare up to 3 messes side-by-side to examine monthly costs, distance from campus, food options, and student ratings.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#304FFE] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-[#253fce] transition-colors shadow-md shadow-[#304FFE]/30"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Discover Messes</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF4E3] text-[#1B1B1B] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-neutral-200/80 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#304FFE] flex items-center justify-center text-white">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold text-[#1B1B1B]">
                Side-by-Side Mess Comparison
              </h1>
              <p className="text-xs text-neutral-500">
                Comparing <strong className="text-[#304FFE]">{comparedMesses.length} of 3</strong> messes. Highlights indicate best value, rating, and capacity.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            {comparedMesses.length < 3 && (
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Another Mess</span>
              </Link>
            )}
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold transition-colors border border-red-200"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          </div>
        </div>

        {/* Legend for Highlights */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold px-2">
          <span className="text-neutral-500">Comparison Highlights:</span>
          <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-[#19B58A] px-2.5 py-1 rounded-lg">
            <Check className="w-3.5 h-3.5" /> Lowest Price
          </span>
          <span className="inline-flex items-center gap-1.5 bg-yellow-100 text-yellow-800 px-2.5 py-1 rounded-lg">
            <Award className="w-3.5 h-3.5" /> Highest Rating
          </span>
          <span className="inline-flex items-center gap-1.5 bg-blue-100 text-[#304FFE] px-2.5 py-1 rounded-lg">
            <Users className="w-3.5 h-3.5" /> Most Available Seats
          </span>
        </div>

        {/* Responsive Comparison Table Container */}
        <div className="bg-white rounded-3xl border border-neutral-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              
              {/* Table Header: Mess Thumbnails & Names */}
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50/70">
                  <th className="p-5 text-xs font-bold uppercase tracking-wider text-neutral-500 w-1/4">
                    Comparison Metric
                  </th>
                  {comparedMesses.map((mess) => (
                    <th key={mess.id} className="p-5 w-1/4 align-top">
                      <div className="space-y-3">
                        {/* Image */}
                        <div className="h-32 w-full rounded-xl overflow-hidden bg-neutral-200 relative">
                          <img
                            src={mess.image}
                            alt={mess.name}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => removeFromCompare(mess.id)}
                            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center transition-colors shadow"
                            title="Remove from comparison"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div>
                          <Link
                            to={`/mess/${mess.id}`}
                            className="text-base font-extrabold text-[#1B1B1B] hover:text-[#F4432D] transition-colors line-clamp-1"
                          >
                            {mess.name}
                          </Link>
                          <span className="text-[11px] text-neutral-500 block truncate">
                            {mess.address}
                          </span>
                        </div>
                        <Link
                          to={`/mess/${mess.id}`}
                          className="inline-block w-full py-1.5 text-center rounded-lg bg-neutral-900 text-white text-xs font-bold hover:bg-[#F4432D] transition-colors"
                        >
                          View Details
                        </Link>
                      </div>
                    </th>
                  ))}
                  {/* Empty Slot if less than 3 */}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <th key={`empty-${i}`} className="p-5 w-1/4 align-middle text-center bg-neutral-50/30 border-l border-neutral-100">
                      <div className="border-2 border-dashed border-neutral-200 rounded-2xl p-6 text-center space-y-2">
                        <Scale className="w-6 h-6 text-neutral-300 mx-auto" />
                        <span className="text-xs font-bold text-neutral-400 block">Empty Slot</span>
                        <Link
                          to="/"
                          className="inline-block text-[11px] font-bold text-[#304FFE] hover:underline"
                        >
                          + Add Mess
                        </Link>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Table Body Rows */}
              <tbody className="divide-y divide-neutral-100 text-xs sm:text-sm">
                
                {/* Row: Monthly Price */}
                <tr>
                  <td className="p-5 font-bold text-neutral-700 bg-neutral-50/50">
                    Monthly Price
                  </td>
                  {comparedMesses.map((mess) => {
                    const isLowest = lowestPrice !== null && mess.price === lowestPrice;
                    return (
                      <td key={mess.id} className="p-5 font-bold">
                        {mess.price !== null ? (
                          <div className="flex items-center gap-2">
                            <span className="text-lg font-black text-[#F4432D] tabular-nums">
                              ₹{mess.price.toLocaleString('en-IN')}
                            </span>
                            {isLowest && (
                              <span className="text-[10px] font-extrabold bg-emerald-100 text-[#19B58A] px-2 py-0.5 rounded-md uppercase">
                                Lowest
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-neutral-400 italic">Details coming soon</span>
                        )}
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <td key={`empty-p-${i}`} className="p-5 bg-neutral-50/20"></td>
                  ))}
                </tr>

                {/* Row: Rating & Reviews */}
                <tr>
                  <td className="p-5 font-bold text-neutral-700 bg-neutral-50/50">
                    Rating & Reviews
                  </td>
                  {comparedMesses.map((mess) => {
                    const isHighest = highestRating !== null && mess.rating === highestRating;
                    return (
                      <td key={mess.id} className="p-5">
                        {mess.rating !== null ? (
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1 font-bold text-[#1B1B1B]">
                              <Star className="w-4 h-4 text-[#FFD400] fill-[#FFD400]" />
                              <span>{mess.rating.toFixed(1)}</span>
                            </div>
                            <span className="text-neutral-400 text-xs">({mess.reviewCount} reviews)</span>
                            {isHighest && (
                              <span className="text-[10px] font-extrabold bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-md uppercase">
                                Top Rated
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-neutral-400 italic">Details coming soon</span>
                        )}
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <td key={`empty-r-${i}`} className="p-5 bg-neutral-50/20"></td>
                  ))}
                </tr>

                {/* Row: Distance from Campus */}
                <tr>
                  <td className="p-5 font-bold text-neutral-700 bg-neutral-50/50">
                    Distance from Campus
                  </td>
                  {comparedMesses.map((mess) => (
                    <td key={mess.id} className="p-5 font-medium">
                      {mess.distanceKm !== null ? (
                        <span className="font-bold text-[#19B58A]">
                          {mess.distanceKm} km from campus
                        </span>
                      ) : (
                        <span className="italic text-neutral-400 bg-neutral-100 px-2 py-1 rounded">
                          Distance not configured
                        </span>
                      )}
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <td key={`empty-d-${i}`} className="p-5 bg-neutral-50/20"></td>
                  ))}
                </tr>

                {/* Row: Available Seats */}
                <tr>
                  <td className="p-5 font-bold text-neutral-700 bg-neutral-50/50">
                    Available Seating
                  </td>
                  {comparedMesses.map((mess) => {
                    const isMost = mostSeats !== null && mess.seats === mostSeats;
                    return (
                      <td key={mess.id} className="p-5 font-semibold">
                        {mess.seats !== null ? (
                          <div className="flex items-center gap-2">
                            <span>{mess.seats} seats</span>
                            {isMost && (
                              <span className="text-[10px] font-extrabold bg-blue-100 text-[#304FFE] px-2 py-0.5 rounded-md uppercase">
                                Most Seats
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-neutral-400 italic">Details coming soon</span>
                        )}
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <td key={`empty-s-${i}`} className="p-5 bg-neutral-50/20"></td>
                  ))}
                </tr>

                {/* Row: Speciality */}
                <tr>
                  <td className="p-5 font-bold text-neutral-700 bg-neutral-50/50">
                    House Speciality
                  </td>
                  {comparedMesses.map((mess) => (
                    <td key={mess.id} className="p-5 text-neutral-700">
                      {mess.speciality}
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <td key={`empty-spec-${i}`} className="p-5 bg-neutral-50/20"></td>
                  ))}
                </tr>

                {/* Row: Meal Timings */}
                <tr>
                  <td className="p-5 font-bold text-neutral-700 bg-neutral-50/50">
                    Meal Timings
                  </td>
                  {comparedMesses.map((mess) => (
                    <td key={mess.id} className="p-5 text-xs text-neutral-600">
                      {mess.timings ? (
                        <div className="space-y-1">
                          <div><strong>Lunch:</strong> {mess.timings.lunch}</div>
                          <div><strong>Dinner:</strong> {mess.timings.dinner}</div>
                        </div>
                      ) : (
                        <span className="italic text-neutral-400">Details coming soon</span>
                      )}
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <td key={`empty-t-${i}`} className="p-5 bg-neutral-50/20"></td>
                  ))}
                </tr>

                {/* Row: Food Categories / Tags */}
                <tr>
                  <td className="p-5 font-bold text-neutral-700 bg-neutral-50/50">
                    Food Options
                  </td>
                  {comparedMesses.map((mess) => (
                    <td key={mess.id} className="p-5">
                      <div className="flex flex-wrap gap-1">
                        {mess.foodTags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-semibold px-2 py-0.5 rounded bg-neutral-100 text-neutral-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                  ))}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <td key={`empty-f-${i}`} className="p-5 bg-neutral-50/20"></td>
                  ))}
                </tr>

                {/* Row: Contact */}
                <tr>
                  <td className="p-5 font-bold text-neutral-700 bg-neutral-50/50">
                    Direct Contact
                  </td>
                  {comparedMesses.map((mess) => {
                    const hasPhone = mess.phone && mess.phone !== 'Contact information not provided';
                    return (
                      <td key={mess.id} className="p-5">
                        {hasPhone ? (
                          <a
                            href={`tel:${mess.phone}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#19B58A] text-white text-xs font-bold hover:bg-[#139873] transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>{mess.phone}</span>
                          </a>
                        ) : (
                          <span className="text-neutral-400 italic text-xs">
                            Contact information not provided
                          </span>
                        )}
                      </td>
                    );
                  })}
                  {Array.from({ length: 3 - comparedMesses.length }).map((_, i) => (
                    <td key={`empty-c-${i}`} className="p-5 bg-neutral-50/20"></td>
                  ))}
                </tr>

              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};
