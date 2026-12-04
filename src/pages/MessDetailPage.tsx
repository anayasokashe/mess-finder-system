import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  Phone,
  MapPin,
  Clock,
  Users,
  Heart,
  Scale,
  Navigation,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Utensils,
  CheckCircle,
  MessageSquare,
  Send,
  AlertCircle,
} from 'lucide-react';
import { useMess } from '../context/MessContext';

export const MessDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { messes, isSaved, toggleSave, isInCompare, toggleCompare, reviews, addReview } = useMess();

  const mess = messes.find((m) => m.id === id);

  // Weekly Menu interactive day tab
  const [selectedDay, setSelectedDay] = useState<string>('Monday');

  // Review Form State
  const [reviewerName, setReviewerName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [formError, setFormError] = useState('');
  const [imgError, setImgError] = useState(false);

  if (!mess) {
    return (
      <div className="min-h-screen bg-[#FFF4E3] py-20 px-4">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 text-center shadow-lg space-y-4">
          <AlertCircle className="w-12 h-12 text-[#F4432D] mx-auto" />
          <h2 className="text-xl font-bold text-[#1B1B1B]">Mess Listing Not Found</h2>
          <p className="text-xs text-neutral-500">
            The mess you are looking for might have been removed or updated.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F4432D] text-white text-xs font-bold rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Discover</span>
          </Link>
        </div>
      </div>
    );
  }

  const saved = isSaved(mess.id);
  const compared = isInCompare(mess.id);
  const hasPhone = mess.phone && mess.phone !== 'Contact information not provided';

  // Filter student reviews for this mess
  const messReviews = reviews.filter((r) => r.messId === mess.id);

  // Active day menu
  const activeMenu = mess.weeklyMenu?.find((m) => m.day === selectedDay) || mess.weeklyMenu?.[0];

  // Google Maps Search and Directions URLs
  const mapsSearchQuery = encodeURIComponent(`${mess.name}, ${mess.address}, Kolhapur, Maharashtra`);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsSearchQuery}`;
  const googleDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsSearchQuery}`;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim()) {
      setFormError('Please enter your name or student ID.');
      return;
    }
    if (!reviewComment.trim() || reviewComment.trim().length < 5) {
      setFormError('Please write a genuine review with at least 5 characters.');
      return;
    }
    setFormError('');
    addReview(mess.id, reviewerName, reviewRating, reviewComment);
    setReviewerName('');
    setReviewComment('');
  };

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="min-h-screen bg-[#FFF4E3] text-[#1B1B1B] pb-20">
      
      {/* Top Breadcrumb & Actions Bar */}
      <div className="bg-[#171717] text-white py-4 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#FFF4E3] hover:text-[#FFD400] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Discover</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Save Button */}
            <button
              type="button"
              onClick={() => toggleSave(mess.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                saved
                  ? 'bg-[#F4432D] text-white'
                  : 'bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-current' : ''}`} />
              <span>{saved ? 'Saved' : 'Save'}</span>
            </button>

            {/* Compare Button */}
            <button
              type="button"
              onClick={() => toggleCompare(mess.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm ${
                compared
                  ? 'bg-[#304FFE] text-white'
                  : 'bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>{compared ? 'In Compare' : 'Add to Compare'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Hero Card for Mess Details */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Mess Cover Image */}
            <div className="lg:col-span-5 relative h-72 sm:h-96 lg:h-auto min-h-[320px] bg-neutral-200">
              {!imgError ? (
                <img
                  src={mess.image}
                  alt={mess.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-neutral-200 flex items-center justify-center text-neutral-500 font-bold">
                  Maharashtrian Mess Image
                </div>
              )}

              {/* Badges on Image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {mess.promotionalBadge && (
                  <span className="px-3 py-1 text-xs font-extrabold rounded-lg bg-[#171717] text-white shadow">
                    {mess.promotionalBadge}
                  </span>
                )}
                <span className="px-3 py-1 text-xs font-bold rounded-lg bg-[#FFF4E3] text-[#F4432D] border border-[#F4432D]/30 shadow flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F4432D]" />
                  100% Maharashtrian Taste
                </span>
              </div>
            </div>

            {/* Mess Key Info */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                
                {/* Title & Price */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-[#1B1B1B] tracking-tight">
                      {mess.name}
                    </h1>
                    <div className="flex items-center gap-1.5 text-sm text-[#858585] mt-1.5">
                      <MapPin className="w-4 h-4 text-[#F4432D] shrink-0" />
                      <span>{mess.address}</span>
                    </div>
                  </div>

                  {/* Monthly Rate */}
                  <div className="bg-[#FFF4E3] p-3.5 rounded-2xl border border-orange-200/60 shrink-0 text-left sm:text-right">
                    <span className="text-xs text-neutral-500 uppercase tracking-wider block font-bold">
                      Monthly Package
                    </span>
                    {mess.price !== null ? (
                      <div className="text-3xl font-black text-[#F4432D] tabular-nums">
                        ₹{mess.price.toLocaleString('en-IN')}
                        <span className="text-xs font-semibold text-neutral-600"> / mo</span>
                      </div>
                    ) : (
                      <span className="text-sm font-bold text-neutral-600 block mt-1">
                        Details coming soon
                      </span>
                    )}
                  </div>
                </div>

                {/* Rating, Capacity, Distance Badges */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  {/* Rating */}
                  <div className="bg-neutral-50 border border-neutral-100 p-3 rounded-2xl flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#FFD400] text-[#171717] flex items-center justify-center font-bold">
                      <Star className="w-4 h-4 fill-current" />
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#1B1B1B] tabular-nums">
                        {mess.rating !== null ? `${mess.rating.toFixed(1)} / 5.0` : 'Coming soon'}
                      </div>
                      <span className="text-[11px] text-[#858585]">
                        {mess.reviewCount} Student Reviews
                      </span>
                    </div>
                  </div>

                  {/* Seats */}
                  <div className="bg-neutral-50 border border-neutral-100 p-3 rounded-2xl flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#19B58A]/15 text-[#19B58A] flex items-center justify-center font-bold">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#1B1B1B] tabular-nums">
                        {mess.seats !== null ? `${mess.seats} Available` : 'Details soon'}
                      </div>
                      <span className="text-[11px] text-[#858585]">Current Seating</span>
                    </div>
                  </div>

                  {/* Distance */}
                  <div className="col-span-2 sm:col-span-1 bg-neutral-50 border border-neutral-100 p-3 rounded-2xl flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#304FFE]/15 text-[#304FFE] flex items-center justify-center font-bold">
                      <Navigation className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-base font-extrabold text-[#1B1B1B] tabular-nums">
                        {mess.distanceKm !== null ? `${mess.distanceKm} km` : 'Not set'}
                      </div>
                      <span className="text-[11px] text-[#858585]">
                        {mess.distanceKm !== null ? 'From Campus Gate' : 'Distance not configured'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Speciality Highlight */}
                <div className="bg-[#FFF4E3]/70 p-4 rounded-2xl border border-orange-200/50">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#F4432D] mb-1">
                    Mess Speciality & Famous Menu
                  </h3>
                  <p className="text-sm font-semibold text-neutral-800">
                    {mess.speciality}
                  </p>
                </div>

                {/* Food Categories / Tags */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                    Food Categories & Diet Options
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {mess.foodTags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-bold px-3 py-1.5 rounded-xl bg-neutral-100 text-neutral-700 border border-neutral-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Daily Meal Timings */}
                <div className="border-t border-neutral-100 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    <span>Serving Timings</span>
                  </h4>
                  {mess.timings ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      {mess.timings.breakfast && (
                        <div className="bg-neutral-50 p-2.5 rounded-xl">
                          <span className="font-bold text-neutral-700 block">Breakfast</span>
                          <span className="text-neutral-500">{mess.timings.breakfast}</span>
                        </div>
                      )}
                      <div className="bg-neutral-50 p-2.5 rounded-xl">
                        <span className="font-bold text-neutral-700 block">Lunch</span>
                        <span className="text-neutral-500">{mess.timings.lunch}</span>
                      </div>
                      <div className="bg-neutral-50 p-2.5 rounded-xl">
                        <span className="font-bold text-neutral-700 block">Dinner</span>
                        <span className="text-neutral-500">{mess.timings.dinner}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs italic text-neutral-400">Timings details coming soon</p>
                  )}
                </div>

              </div>

              {/* Action Buttons: Phone & Maps */}
              <div className="border-t border-neutral-100 pt-5 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  
                  {/* Working Call Button */}
                  {hasPhone ? (
                    <a
                      href={`tel:${mess.phone}`}
                      className="py-3 px-4 rounded-xl bg-[#19B58A] hover:bg-[#139a75] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call {mess.phone}</span>
                    </a>
                  ) : (
                    <div className="py-3 px-4 rounded-xl bg-neutral-100 text-neutral-400 text-xs font-medium flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4 text-neutral-300" />
                      <span>Contact information not provided</span>
                    </div>
                  )}

                  {/* View on Google Maps Button */}
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-[#304FFE] hover:bg-[#253fce] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>View on Maps</span>
                  </a>

                  {/* Get Directions Button */}
                  <a
                    href={googleDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-[#F4432D] hover:bg-[#de3722] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md active:scale-95"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions</span>
                  </a>

                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Section 9: Weekly Menu Interface */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-neutral-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4432D]">
                <Calendar className="w-4 h-4" />
                <span>Daily Food Schedule</span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#1B1B1B] mt-1">
                Authentic Weekly Mess Menu
              </h2>
            </div>
            <span className="text-xs font-semibold text-neutral-500 bg-neutral-100 px-3 py-1.5 rounded-xl self-start sm:self-auto">
              Selected Day: <strong className="text-[#171717]">{selectedDay}</strong>
            </span>
          </div>

          {/* Interactive Day Selector Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
            {daysOfWeek.map((day) => {
              const isSelected = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-[#171717] text-[#FFD400] shadow-md scale-105'
                      : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Active Day Menu Details */}
          {activeMenu ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Breakfast */}
              <div className="bg-[#FFF4E3]/60 border border-orange-100 p-5 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F4432D]">Breakfast</span>
                  <span className="text-[10px] font-semibold bg-white px-2 py-0.5 rounded text-neutral-600">Morning</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#1B1B1B] pt-1">
                  {activeMenu.breakfast}
                </div>
                <p className="text-xs text-neutral-500">Freshly prepared, unlimited tea / coffee with hot breakfast</p>
              </div>

              {/* Lunch */}
              <div className="bg-neutral-50 border border-neutral-200 p-5 rounded-2xl space-y-2 relative overflow-hidden">
                {activeMenu.isSpecial && (
                  <div className="absolute top-0 right-0 bg-[#FFD400] text-[#171717] text-[10px] font-extrabold px-3 py-0.5 rounded-bl-lg">
                    Special Feast
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#19B58A]">Lunch</span>
                  <span className="text-[10px] font-semibold bg-white px-2 py-0.5 rounded text-neutral-600">Afternoon</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#1B1B1B] pt-1 leading-snug">
                  {activeMenu.lunch}
                </div>
                {activeMenu.nonVegOptions && (
                  <div className="mt-2 text-xs font-bold text-[#F4432D] bg-red-50 p-2 rounded-lg border border-red-100">
                    Non-Veg Option: {activeMenu.nonVegOptions}
                  </div>
                )}
              </div>

              {/* Dinner */}
              <div className="bg-neutral-50 border border-neutral-200 p-5 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#304FFE]">Dinner</span>
                  <span className="text-[10px] font-semibold bg-white px-2 py-0.5 rounded text-neutral-600">Night</span>
                </div>
                <div className="text-sm sm:text-base font-bold text-[#1B1B1B] pt-1 leading-snug">
                  {activeMenu.dinner}
                </div>
                <p className="text-xs text-neutral-500">Hot chapati/bhakri made fresh to order on tawa</p>
              </div>

            </div>
          ) : (
            <p className="text-xs text-neutral-500 italic">Menu for this day is coming soon.</p>
          )}
        </div>

        {/* Section 12: Student Reviews & Submission */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-neutral-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Review Submission Form */}
            <div className="lg:col-span-5 bg-neutral-50 p-6 rounded-2xl border border-neutral-200 space-y-4">
              <div>
                <h3 className="text-lg font-extrabold text-[#1B1B1B]">Write an Honest Review</h3>
                <p className="text-xs text-neutral-500 mt-1">
                  Help fellow Kasba Bawda students find healthy, tasty meals.
                </p>
              </div>

              {formError && (
                <div className="text-xs text-red-600 bg-red-50 p-3 rounded-xl border border-red-200 font-medium">
                  {formError}
                </div>
              )}

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Your Name / Branch
                  </label>
                  <input
                    type="text"
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    placeholder="e.g. Omkar (DYP Computer Dept)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#F4432D] text-sm bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Rating (1 to 5 Stars)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className="p-1 text-2xl transition-transform hover:scale-110 focus:outline-none"
                      >
                        <Star
                          className={`w-7 h-7 ${
                            star <= reviewRating
                              ? 'text-[#FFD400] fill-[#FFD400]'
                              : 'text-neutral-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="text-xs font-bold text-neutral-600 ml-2">
                      {reviewRating} of 5 Stars
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-1.5">
                    Your Experience & Comments
                  </label>
                  <textarea
                    rows={4}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share details on food taste, hygiene, chapati softness, crowd timings..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-[#F4432D] text-sm bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#F4432D] hover:bg-[#de3722] text-white text-xs font-extrabold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 shadow-md shadow-[#F4432D]/30"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Student Review</span>
                </button>
              </form>
            </div>

            {/* Right: Existing & Submitted Reviews */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#F4432D]" />
                  <h3 className="text-lg font-extrabold text-[#1B1B1B]">
                    Student Reviews ({messReviews.length})
                  </h3>
                </div>
                <div className="text-xs font-bold text-neutral-500">
                  Overall Score: <span className="text-[#F4432D] text-sm">{mess.rating?.toFixed(1) || '4.0'} / 5.0</span>
                </div>
              </div>

              {messReviews.length > 0 ? (
                <div className="space-y-3 max-h-[460px] overflow-y-auto pr-2">
                  {messReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="bg-neutral-50 p-4 rounded-2xl border border-neutral-100 space-y-2 hover:border-neutral-200 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-[#1B1B1B]">{rev.authorName}</span>
                          {rev.verifiedStudent && (
                            <span className="text-[10px] font-bold text-[#19B58A] bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                              <CheckCircle className="w-2.5 h-2.5" />
                              Student
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < rev.rating
                                  ? 'text-[#FFD400] fill-[#FFD400]'
                                  : 'text-neutral-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-neutral-700 leading-relaxed">{rev.comment}</p>
                      <div className="text-[10px] text-neutral-400">{rev.date}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-neutral-50 rounded-2xl border border-neutral-100">
                  <Utensils className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
                  <p className="text-xs text-neutral-500 font-semibold">
                    No individual reviews submitted yet for {mess.name}.
                  </p>
                  <p className="text-[11px] text-neutral-400 mt-1">
                    Be the first student to submit an honest rating!
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
