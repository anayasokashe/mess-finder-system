import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  User,
  LogOut,
  Save,
  DollarSign,
  Users,
  Phone,
  Clock,
  Calendar,
  Image as ImageIcon,
  MessageSquare,
  AlertCircle,
  CheckCircle,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';
import { useMess } from '../context/MessContext';
import { Mess, DayMenu } from '../types';

export const OwnerDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, messes, updateMess, logout, reviews } = useMess();

  // Find assigned mess
  const assignedMess = messes.find((m) => m.id === user?.messId) || messes[0];

  const [activeTab, setActiveTab] = useState<
    'overview' | 'details' | 'price' | 'menu' | 'timings' | 'seats' | 'contact' | 'image' | 'reviews'
  >('overview');

  // Local form states for editing assigned mess
  const [formData, setFormData] = useState<Mess>(() => JSON.parse(JSON.stringify(assignedMess)));
  const [savedStatus, setSavedStatus] = useState(false);

  // If not logged in as owner
  if (!user || user.role !== 'owner') {
    return (
      <div className="min-h-screen bg-[#171717] py-20 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 p-8 rounded-3xl text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-[#FFD400] mx-auto" />
          <h2 className="text-xl font-bold text-white">Owner Access Required</h2>
          <p className="text-xs text-neutral-400">
            Please log in with an authorized owner account to manage your mess listing.
          </p>
          <Link
            to="/owner-login"
            className="inline-block px-5 py-2.5 bg-[#FFD400] text-[#171717] text-xs font-bold rounded-xl"
          >
            Go to Owner Login
          </Link>
        </div>
      </div>
    );
  }

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    updateMess(formData);
    setSavedStatus(true);
    setTimeout(() => setSavedStatus(false), 3000);
  };

  const handleMenuChange = (dayIndex: number, field: keyof DayMenu, val: string) => {
    const updatedWeekly = [...formData.weeklyMenu];
    updatedWeekly[dayIndex] = {
      ...updatedWeekly[dayIndex],
      [field]: val,
    };
    setFormData({
      ...formData,
      weeklyMenu: updatedWeekly,
    });
  };

  const messReviews = reviews.filter((r) => r.messId === assignedMess.id);

  return (
    <div className="min-h-screen bg-[#FFF4E3] text-[#1B1B1B] pb-20">
      
      {/* Top Banner */}
      <div className="bg-[#171717] text-white border-b border-neutral-800 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FFD400] text-[#171717] flex items-center justify-center font-bold">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold text-[#FFF4E3]">
                  {assignedMess.name} — Owner Dashboard
                </h1>
                <span className="text-[10px] font-bold bg-[#FFD400] text-[#171717] px-2 py-0.5 rounded-full">
                  Owner Mode
                </span>
              </div>
              <span className="text-xs text-neutral-400">
                Logged in as: {user.email} (Editing restricted strictly to your assigned mess)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to={`/mess/${assignedMess.id}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-xs font-bold text-neutral-300 hover:text-white rounded-xl transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Public Page</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-red-950/60 hover:bg-red-900 text-red-300 text-xs font-bold rounded-xl transition-colors border border-red-800/40"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        
        {/* Frontend Demo Notice */}
        <div className="bg-white border border-[#FFD400] rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <ShieldAlert className="w-5 h-5 text-[#FFD400] shrink-0" />
            <div className="text-xs text-neutral-600">
              <strong className="text-neutral-900 block">Frontend Demo Mode:</strong>
              Changes made here update your browser&apos;s localStorage immediately and reflect across the public Mess Directory, comparison table, and detail pages.
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 bg-[#19B58A] hover:bg-[#139873] text-white text-xs font-extrabold uppercase rounded-xl flex items-center gap-1.5 shadow"
          >
            {savedStatus ? <CheckCircle className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{savedStatus ? 'Saved!' : 'Save All Changes'}</span>
          </button>
        </div>

        {/* Layout Grid: Sidebar Navigation + Main Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Navigation Tabs (Sidebar) */}
          <div className="lg:col-span-3 bg-white p-3 rounded-2xl border border-neutral-200/80 shadow-sm space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 px-3 py-2 block">
              Dashboard Controls
            </span>
            {[
              { id: 'overview', label: 'Overview & Profile', icon: User },
              { id: 'details', label: 'Edit Mess Details', icon: Save },
              { id: 'price', label: 'Change Monthly Price', icon: DollarSign },
              { id: 'menu', label: 'Update Weekly Menu', icon: Calendar },
              { id: 'timings', label: 'Update Meal Timings', icon: Clock },
              { id: 'seats', label: 'Update Available Seats', icon: Users },
              { id: 'contact', label: 'Update Contact Number', icon: Phone },
              { id: 'image', label: 'Manage Cover Image', icon: ImageIcon },
              { id: 'reviews', label: 'Student Reviews', icon: MessageSquare },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                    isActive
                      ? 'bg-[#171717] text-[#FFD400] shadow-sm'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div className="lg:col-span-9 bg-white p-6 sm:p-8 rounded-2xl border border-neutral-200/80 shadow-sm">
            
            {/* 1. OVERVIEW & PROFILE */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold text-[#1B1B1B]">My Mess Profile Overview</h2>
                  <p className="text-xs text-neutral-500">Live statistics and student visibility for your mess.</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                    <span className="text-[11px] font-bold text-neutral-500 uppercase">Monthly Price</span>
                    <div className="text-2xl font-black text-[#F4432D] tabular-nums mt-1">
                      {formData.price ? `₹${formData.price}` : 'Coming soon'}
                    </div>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                    <span className="text-[11px] font-bold text-neutral-500 uppercase">Available Seats</span>
                    <div className="text-2xl font-black text-[#19B58A] tabular-nums mt-1">
                      {formData.seats !== null ? `${formData.seats} Seats` : 'Coming soon'}
                    </div>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                    <span className="text-[11px] font-bold text-neutral-500 uppercase">Average Rating</span>
                    <div className="text-2xl font-black text-[#FFD400] tabular-nums mt-1">
                      {formData.rating ? `${formData.rating.toFixed(1)} ★` : 'Coming soon'}
                    </div>
                  </div>
                  <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-100">
                    <span className="text-[11px] font-bold text-neutral-500 uppercase">Total Reviews</span>
                    <div className="text-2xl font-black text-[#304FFE] tabular-nums mt-1">
                      {formData.reviewCount}
                    </div>
                  </div>
                </div>

                <div className="border border-neutral-200 rounded-xl p-4 space-y-2">
                  <h3 className="text-xs font-bold uppercase text-neutral-700">Current Address</h3>
                  <p className="text-sm font-medium text-neutral-900">{formData.address}</p>
                  <h3 className="text-xs font-bold uppercase text-neutral-700 pt-2">Speciality</h3>
                  <p className="text-sm font-medium text-neutral-900">{formData.speciality}</p>
                </div>
              </div>
            )}

            {/* 2. EDIT MESS DETAILS */}
            {activeTab === 'details' && (
              <form onSubmit={handleSave} className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#1B1B1B]">Edit Mess Information</h2>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Mess Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#F4432D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Full Address in Kasba Bawda</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#F4432D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Speciality / Signature Dishes</label>
                  <textarea
                    rows={3}
                    value={formData.speciality}
                    onChange={(e) => setFormData({ ...formData, speciality: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#F4432D]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Promotional Badge Text</label>
                  <input
                    type="text"
                    value={formData.promotionalBadge}
                    onChange={(e) => setFormData({ ...formData, promotionalBadge: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#F4432D]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#F4432D] text-white text-xs font-bold rounded-xl hover:bg-[#de3722]"
                >
                  Save Mess Details
                </button>
              </form>
            )}

            {/* 3. CHANGE MONTHLY PRICE */}
            {activeTab === 'price' && (
              <form onSubmit={handleSave} className="space-y-4 max-w-md">
                <h2 className="text-xl font-extrabold text-[#1B1B1B]">Change Monthly Package Price</h2>
                <p className="text-xs text-neutral-500">
                  Update the monthly student subscription rate. Displayed on public discovery and comparison.
                </p>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Monthly Price (in ₹)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-neutral-500 font-bold">₹</span>
                    <input
                      type="number"
                      value={formData.price ?? ''}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value ? Number(e.target.value) : null })}
                      placeholder="e.g. 2800"
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-neutral-300 text-base font-bold focus:outline-none focus:border-[#F4432D]"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#19B58A] text-white text-xs font-bold rounded-xl hover:bg-[#139873]"
                >
                  Update Monthly Price
                </button>
              </form>
            )}

            {/* 4. UPDATE WEEKLY MENU */}
            {activeTab === 'menu' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#1B1B1B]">Update Weekly Schedule</h2>
                    <p className="text-xs text-neutral-500">Edit menu items for each day from Monday to Sunday.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSave()}
                    className="px-4 py-2 bg-[#F4432D] text-white text-xs font-bold rounded-xl"
                  >
                    Save Menu
                  </button>
                </div>

                <div className="space-y-4">
                  {formData.weeklyMenu.map((m, idx) => (
                    <div key={m.day} className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 space-y-3">
                      <div className="flex items-center justify-between font-bold text-sm text-[#1B1B1B]">
                        <span>{m.day}</span>
                        {m.isSpecial && (
                          <span className="text-[10px] bg-[#FFD400] px-2 py-0.5 rounded text-[#171717]">
                            Special Day
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div>
                          <label className="block text-neutral-600 font-semibold mb-1">Breakfast</label>
                          <input
                            type="text"
                            value={m.breakfast}
                            onChange={(e) => handleMenuChange(idx, 'breakfast', e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-neutral-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-neutral-600 font-semibold mb-1">Lunch</label>
                          <input
                            type="text"
                            value={m.lunch}
                            onChange={(e) => handleMenuChange(idx, 'lunch', e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-neutral-300 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-neutral-600 font-semibold mb-1">Dinner</label>
                          <input
                            type="text"
                            value={m.dinner}
                            onChange={(e) => handleMenuChange(idx, 'dinner', e.target.value)}
                            className="w-full px-2.5 py-1.5 bg-white border border-neutral-300 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. UPDATE MEAL TIMINGS */}
            {activeTab === 'timings' && (
              <form onSubmit={handleSave} className="space-y-4 max-w-lg">
                <h2 className="text-xl font-extrabold text-[#1B1B1B]">Update Meal Timings</h2>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Breakfast Timing</label>
                  <input
                    type="text"
                    value={formData.timings?.breakfast || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        timings: {
                          lunch: formData.timings?.lunch || '11:30 AM – 3:00 PM',
                          dinner: formData.timings?.dinner || '7:30 PM – 10:30 PM',
                          breakfast: e.target.value,
                        },
                      })
                    }
                    placeholder="e.g. 7:30 AM – 10:00 AM"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Lunch Timing</label>
                  <input
                    type="text"
                    value={formData.timings?.lunch || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        timings: {
                          breakfast: formData.timings?.breakfast,
                          dinner: formData.timings?.dinner || '7:30 PM – 10:30 PM',
                          lunch: e.target.value,
                        },
                      })
                    }
                    placeholder="e.g. 11:30 AM – 3:00 PM"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Dinner Timing</label>
                  <input
                    type="text"
                    value={formData.timings?.dinner || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        timings: {
                          breakfast: formData.timings?.breakfast,
                          lunch: formData.timings?.lunch || '11:30 AM – 3:00 PM',
                          dinner: e.target.value,
                        },
                      })
                    }
                    placeholder="e.g. 7:30 PM – 10:30 PM"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#304FFE] text-white text-xs font-bold rounded-xl"
                >
                  Save Timings
                </button>
              </form>
            )}

            {/* 6. UPDATE AVAILABLE SEATS */}
            {activeTab === 'seats' && (
              <form onSubmit={handleSave} className="space-y-4 max-w-md">
                <h2 className="text-xl font-extrabold text-[#1B1B1B]">Update Available Seating</h2>
                <p className="text-xs text-neutral-500">
                  Keep students informed on how many empty dining seats are currently available.
                </p>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Available Seats</label>
                  <input
                    type="number"
                    value={formData.seats ?? ''}
                    onChange={(e) => setFormData({ ...formData, seats: e.target.value ? Number(e.target.value) : null })}
                    placeholder="e.g. 22"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-base font-bold"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#19B58A] text-white text-xs font-bold rounded-xl"
                >
                  Save Available Seats
                </button>
              </form>
            )}

            {/* 7. UPDATE CONTACT NUMBER */}
            {activeTab === 'contact' && (
              <form onSubmit={handleSave} className="space-y-4 max-w-md">
                <h2 className="text-xl font-extrabold text-[#1B1B1B]">Update Contact Number</h2>
                <p className="text-xs text-neutral-500">
                  Students will use this phone number to call and query daily admission.
                </p>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Phone Number (10 digits)</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 9545097270"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-base font-bold"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#F4432D] text-white text-xs font-bold rounded-xl"
                >
                  Save Contact Number
                </button>
              </form>
            )}

            {/* 8. MANAGE COVER IMAGE */}
            {activeTab === 'image' && (
              <form onSubmit={handleSave} className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#1B1B1B]">Manage Cover Image</h2>
                <div className="h-44 w-full rounded-2xl overflow-hidden bg-neutral-100 max-w-md">
                  <img src={formData.image} alt={formData.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Image Path or URL</label>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-xs font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-neutral-900 text-white text-xs font-bold rounded-xl"
                >
                  Update Image
                </button>
              </form>
            )}

            {/* 9. VIEW REVIEWS */}
            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#1B1B1B]">Student Reviews for {assignedMess.name}</h2>
                <p className="text-xs text-neutral-500">
                  Honest student feedback helps you improve menu quality and attract more admissions.
                </p>
                {messReviews.length > 0 ? (
                  <div className="space-y-3">
                    {messReviews.map((rev) => (
                      <div key={rev.id} className="p-4 bg-neutral-50 rounded-xl border border-neutral-200 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-neutral-800">{rev.authorName}</span>
                          <span className="text-xs font-bold text-[#FFD400]">{'★'.repeat(rev.rating)}</span>
                        </div>
                        <p className="text-xs text-neutral-700">{rev.comment}</p>
                        <span className="text-[10px] text-neutral-400 block">{rev.date}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-neutral-500 italic">No reviews received yet.</p>
                )}
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
