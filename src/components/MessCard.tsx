import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Phone, MapPin, Clock, Users, Heart, Scale, Check, ChevronRight, ShieldCheck } from 'lucide-react';
import { Mess } from '../types';
import { useMess } from '../context/MessContext';

interface MessCardProps {
  mess: Mess;
}

export const MessCard: React.FC<MessCardProps> = ({ mess }) => {
  const { toggleSave, isSaved, toggleCompare, isInCompare } = useMess();
  const [imgError, setImgError] = useState(false);

  const saved = isSaved(mess.id);
  const compared = isInCompare(mess.id);

  const hasPhone = mess.phone && mess.phone !== 'Contact information not provided';

  // Format timings display
  const timingText = mess.timings
    ? `${mess.timings.lunch} | ${mess.timings.dinner}`
    : 'Details coming soon';

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden border border-neutral-200 hover:border-neutral-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
      style={{
        borderTop: `4px solid ${mess.accentColor || '#F4432D'}`,
      }}
    >
      <div>
        {/* Card Image & Badges Container */}
        <div className="relative h-48 w-full bg-neutral-100 overflow-hidden">
          {!imgError ? (
            <img
              src={mess.image}
              alt={mess.name}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-neutral-200 to-neutral-300 flex items-center justify-center text-neutral-500 font-semibold text-sm">
              Authentic Maharashtrian Food
            </div>
          )}

          {/* Top Floating Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center max-w-[80%]">
            {mess.promotionalBadge && (
              <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-[#171717] text-white shadow-md">
                {mess.promotionalBadge}
              </span>
            )}
            {mess.isMaharashtrian && (
              <span className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-[#FFF4E3] text-[#F4432D] border border-[#F4432D]/30 shadow-sm flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#F4432D]" />
                Maharashtrian
              </span>
            )}
          </div>

          {/* Action Buttons: Heart & Compare */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {/* Save / Heart Button */}
            <button
              type="button"
              onClick={() => toggleSave(mess.id)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform active:scale-90 shadow-md ${
                saved
                  ? 'bg-[#F4432D] text-white'
                  : 'bg-white/90 backdrop-blur-sm text-neutral-700 hover:text-[#F4432D] hover:bg-white'
              }`}
              title={saved ? 'Remove from saved' : 'Save mess'}
              aria-label={saved ? 'Remove from saved' : 'Save mess'}
            >
              <Heart className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            </button>

            {/* Compare Button */}
            <button
              type="button"
              onClick={() => toggleCompare(mess.id)}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform active:scale-90 shadow-md ${
                compared
                  ? 'bg-[#304FFE] text-white'
                  : 'bg-white/90 backdrop-blur-sm text-neutral-700 hover:text-[#304FFE] hover:bg-white'
              }`}
              title={compared ? 'In comparison' : 'Add to compare'}
              aria-label={compared ? 'In comparison' : 'Add to compare'}
            >
              {compared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
            </button>
          </div>

          {/* Bottom Overlay on Image: Rating & Seats */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-medium">
            {/* Rating */}
            <div className="bg-[#171717]/90 backdrop-blur-sm text-white px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow">
              <Star className="w-3.5 h-3.5 fill-[#FFD400] text-[#FFD400]" />
              <span className="font-bold text-white">
                {mess.rating !== null ? mess.rating.toFixed(1) : 'Coming soon'}
              </span>
              {mess.reviewCount > 0 && (
                <span className="text-neutral-400 text-[10px]">({mess.reviewCount})</span>
              )}
            </div>

            {/* Seats */}
            <div className="bg-white/95 backdrop-blur-sm text-neutral-800 px-2.5 py-1 rounded-lg flex items-center gap-1.5 shadow font-semibold">
              <Users className="w-3.5 h-3.5 text-[#19B58A]" />
              <span>
                {mess.seats !== null ? `${mess.seats} seats left` : 'Seats info soon'}
              </span>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 space-y-4">
          
          {/* Title & Monthly Price */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <Link
                to={`/mess/${mess.id}`}
                className="text-xl font-bold text-[#1B1B1B] hover:text-[#F4432D] transition-colors leading-snug line-clamp-1"
              >
                {mess.name}
              </Link>
              <div className="flex items-center gap-1.5 text-xs text-[#858585] mt-1">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-neutral-400" />
                <span className="truncate">{mess.address}</span>
              </div>
            </div>

            {/* Price Badge */}
            <div className="text-right shrink-0">
              {mess.price !== null ? (
                <div>
                  <span className="text-xl font-extrabold text-[#F4432D] tabular-nums">
                    ₹{mess.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] text-[#858585] block font-medium">/ month</span>
                </div>
              ) : (
                <span className="text-xs font-bold text-neutral-500 bg-neutral-100 px-2.5 py-1 rounded-lg block">
                  Details coming soon
                </span>
              )}
            </div>
          </div>

          {/* Distance Note */}
          <div className="text-[11px] font-medium text-neutral-500 flex items-center justify-between border-t border-neutral-100 pt-2.5">
            <span>Distance from Campus:</span>
            {mess.distanceKm !== null ? (
              <span className="font-bold text-[#19B58A] bg-emerald-50 px-2 py-0.5 rounded">
                {mess.distanceKm} km away
              </span>
            ) : (
              <span className="italic text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded">
                Distance not configured
              </span>
            )}
          </div>

          {/* Speciality */}
          <div className="text-xs text-neutral-700 bg-[#FFF4E3]/60 p-2.5 rounded-xl border border-[#FFF4E3]">
            <span className="font-bold text-[#1B1B1B]">Speciality: </span>
            <span className="line-clamp-2">{mess.speciality}</span>
          </div>

          {/* Food Tags */}
          <div className="flex flex-wrap gap-1.5">
            {mess.foodTags.slice(0, 3).map((tag, idx) => (
              <span
                key={idx}
                className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-neutral-100 text-neutral-700"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Meal Timings */}
          <div className="flex items-center gap-2 text-xs text-[#858585] border-t border-neutral-100 pt-2.5">
            <Clock className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            <span className="truncate">{timingText}</span>
          </div>

        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="p-5 pt-0 space-y-2">
        <div className="grid grid-cols-2 gap-2">
          {/* View Details Button */}
          <Link
            to={`/mess/${mess.id}`}
            className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-neutral-900 hover:bg-[#F4432D] text-white text-xs font-bold transition-colors duration-200 shadow-sm"
          >
            <span>View Details</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>

          {/* Contact Button */}
          {hasPhone ? (
            <a
              href={`tel:${mess.phone}`}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#19B58A] hover:bg-[#149873] text-white text-xs font-bold transition-colors duration-200 shadow-sm"
              title={`Call ${mess.name} at ${mess.phone}`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Mess</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl bg-neutral-100 text-neutral-400 text-[11px] font-medium cursor-not-allowed"
              title="Contact information not provided"
            >
              <Phone className="w-3.5 h-3.5 text-neutral-300" />
              <span className="truncate">No Contact</span>
            </button>
          )}
        </div>

        {/* Quick Compare Toggle */}
        <button
          type="button"
          onClick={() => toggleCompare(mess.id)}
          className={`w-full py-1.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
            compared
              ? 'bg-[#304FFE]/10 text-[#304FFE] border border-[#304FFE]/30'
              : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100'
          }`}
        >
          <Scale className="w-3 h-3" />
          <span>{compared ? 'Remove from Compare' : '+ Add to Compare'}</span>
        </button>
      </div>
    </div>
  );
};
