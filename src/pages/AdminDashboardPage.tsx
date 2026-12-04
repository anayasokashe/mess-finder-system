import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Plus,
  Edit2,
  Trash2,
  Phone,
  MapPin,
  Navigation,
  RotateCcw,
  LogOut,
  ExternalLink,
  CheckCircle,
  X,
  Save,
  AlertTriangle,
  Star,
  Users,
} from 'lucide-react';
import { useMess } from '../context/MessContext';
import { Mess } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { messes, reviews, updateMess, deleteMess, addMess, resetToDefaultData, user, logout } = useMess();

  const [activeTab, setActiveTab] = useState<'listings' | 'contacts' | 'distances' | 'addresses'>('listings');
  const [editingMess, setEditingMess] = useState<Mess | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // New mess form state
  const [newMessName, setNewMessName] = useState('');
  const [newMessPrice, setNewMessPrice] = useState<number | ''>(2500);
  const [newMessPhone, setNewMessPhone] = useState('');
  const [newMessAddress, setNewMessAddress] = useState('');
  const [newMessSpeciality, setNewMessSpeciality] = useState('');
  const [newMessSeats, setNewMessSeats] = useState<number | ''>(20);
  const [newMessDistance, setNewMessDistance] = useState<number | ''>('');

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen bg-[#171717] py-20 px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-neutral-900 border border-neutral-800 p-8 rounded-3xl text-center space-y-4">
          <ShieldCheck className="w-12 h-12 text-[#304FFE] mx-auto" />
          <h2 className="text-xl font-bold text-white">Administrator Access Required</h2>
          <p className="text-xs text-neutral-400">
            Please log in with campus admin credentials to access listing governance.
          </p>
          <Link
            to="/admin-login"
            className="inline-block px-5 py-2.5 bg-[#304FFE] text-white text-xs font-bold rounded-xl"
          >
            Go to Admin Login
          </Link>
        </div>
      </div>
    );
  }

  // Handle Save Edited Mess
  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMess) return;
    updateMess(editingMess);
    setEditingMess(null);
  };

  // Handle Add New Mess
  const handleAddNewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessName.trim()) return;

    addMess({
      name: newMessName.trim(),
      price: newMessPrice === '' ? null : Number(newMessPrice),
      rating: 4.0,
      reviewCount: 0,
      seats: newMessSeats === '' ? null : Number(newMessSeats),
      phone: newMessPhone.trim() || 'Contact information not provided',
      address: newMessAddress.trim() || 'Kasba Bawda, Kolhapur',
      area: 'Kasba Bawda, Kolhapur',
      speciality: newMessSpeciality.trim() || 'Homestyle Maharashtrian Thali',
      foodTags: ['Pure Veg', 'Maharashtrian'],
      promotionalBadge: 'New Listing',
      isMaharashtrian: true,
      cuisineType: 'pure-veg',
      distanceKm: newMessDistance === '' ? null : Number(newMessDistance),
      image: '/src/assets/images/kolhapuri_thali_meal_1793528229621.jpg',
      accentColor: '#F4432D',
      weeklyMenu: [
        { day: 'Monday', breakfast: 'Poha & Chai', lunch: 'Chapati, Bhaji, Dal, Rice', dinner: 'Bhakri, Pithla, Rice' },
        { day: 'Tuesday', breakfast: 'Upma', lunch: 'Puri Bhaji, Rice', dinner: 'Chapati, Usal, Dal, Rice' },
        { day: 'Wednesday', breakfast: 'Poha', lunch: 'Chapati, Shev Bhaji, Rice', dinner: 'Chapati, Dal, Rice' },
        { day: 'Thursday', breakfast: 'Khichdi', lunch: 'Chapati, Paneer, Rice', dinner: 'Bhakri, Dal, Rice' },
        { day: 'Friday', breakfast: 'Poha', lunch: 'Chapati, Chole, Rice', dinner: 'Chapati, Bhaji, Rice' },
        { day: 'Saturday', breakfast: 'Misal Pav', lunch: 'Khichdi, Kadhi', dinner: 'Chapati, Bhaji, Rice' },
        { day: 'Sunday', breakfast: 'Puri Bhaji', lunch: 'Special Sunday Thali', dinner: 'Light Dinner' },
      ],
      timings: {
        lunch: '11:30 AM – 3:00 PM',
        dinner: '7:30 PM – 10:30 PM',
      },
    });

    setIsAddingNew(false);
    setNewMessName('');
    setNewMessPrice(2500);
    setNewMessPhone('');
    setNewMessAddress('');
    setNewMessSpeciality('');
    setNewMessSeats(20);
    setNewMessDistance('');
  };

  const handleDelete = (id: string) => {
    deleteMess(id);
    setDeleteConfirmId(null);
  };

  const configuredDistancesCount = messes.filter((m) => m.distanceKm !== null).length;
  const verifiedPhonesCount = messes.filter(
    (m) => m.phone && m.phone !== 'Contact information not provided'
  ).length;

  return (
    <div className="min-h-screen bg-[#FFF4E3] text-[#1B1B1B] pb-24">
      
      {/* Admin Top Bar */}
      <div className="bg-[#171717] text-white border-b border-neutral-800 py-4 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#304FFE] flex items-center justify-center text-white font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-[#FFF4E3]">
                  Mess Directory Campus Administration
                </h1>
                <span className="text-[10px] font-bold bg-[#304FFE] text-white px-2 py-0.5 rounded-full">
                  Super Admin
                </span>
              </div>
              <span className="text-xs text-neutral-400">
                Kasba Bawda College Zone, Kolhapur
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetToDefaultData}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-[#FFD400] text-xs font-bold rounded-xl transition-colors border border-neutral-700"
              title="Reset all messes and phone numbers to original defaults"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Sample Data</span>
            </button>

            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-950/60 hover:bg-red-900 text-red-300 text-xs font-bold rounded-xl transition-colors border border-red-800/40"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        
        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Total Mess Listings
            </span>
            <div className="text-3xl font-black text-[#171717] tabular-nums mt-1">
              {messes.length}
            </div>
            <span className="text-[10px] text-neutral-400 block mt-0.5">Active directory listings</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Verified Contacts
            </span>
            <div className="text-3xl font-black text-[#19B58A] tabular-nums mt-1">
              {verifiedPhonesCount}
            </div>
            <span className="text-[10px] text-neutral-400 block mt-0.5">Working phone numbers</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Distances Set
            </span>
            <div className="text-3xl font-black text-[#304FFE] tabular-nums mt-1">
              {configuredDistancesCount} / {messes.length}
            </div>
            <span className="text-[10px] text-neutral-400 block mt-0.5">Campus proximity calibrated</span>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Total Student Reviews
            </span>
            <div className="text-3xl font-black text-[#F4432D] tabular-nums mt-1">
              {reviews.length}
            </div>
            <span className="text-[10px] text-neutral-400 block mt-0.5">Community feedback</span>
          </div>
        </div>

        {/* Tab Selector & Add New Mess Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-3 rounded-2xl border border-neutral-200 shadow-sm">
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'listings', label: 'All Mess Listings' },
              { id: 'contacts', label: 'Manage Contact Numbers' },
              { id: 'distances', label: 'Configure Distances' },
              { id: 'addresses', label: 'Update Addresses' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#171717] text-white shadow-sm'
                    : 'text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsAddingNew(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4432D] hover:bg-[#de3722] text-white text-xs font-extrabold uppercase tracking-wider transition-colors shadow-sm self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Mess</span>
          </button>
        </div>

        {/* TAB 1: ALL MESS LISTINGS */}
        {activeTab === 'listings' && (
          <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-neutral-100 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-[#1B1B1B]">Manage Mess Listings</h2>
                <p className="text-xs text-neutral-500">
                  Full control over all messes (including On The Way Mess &amp; New Maharashtrian Mess).
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 text-[11px] font-bold uppercase tracking-wider">
                    <th className="p-4">Mess Name</th>
                    <th className="p-4">Monthly Price</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4">Seats</th>
                    <th className="p-4">Contact Phone</th>
                    <th className="p-4">Distance</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {messes.map((mess) => (
                    <tr key={mess.id} className="hover:bg-neutral-50/70 transition-colors">
                      <td className="p-4 font-bold text-neutral-900">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={mess.image}
                            alt={mess.name}
                            className="w-9 h-9 rounded-lg object-cover shrink-0"
                          />
                          <div>
                            <span className="block">{mess.name}</span>
                            <span className="text-[10px] text-neutral-400 font-normal truncate max-w-xs block">
                              {mess.address}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-bold text-[#F4432D]">
                        {mess.price !== null ? `₹${mess.price.toLocaleString('en-IN')}` : (
                          <span className="text-neutral-400 italic font-normal">Coming soon</span>
                        )}
                      </td>
                      <td className="p-4 font-semibold text-neutral-700">
                        {mess.rating !== null ? `${mess.rating.toFixed(1)} ★` : 'Coming soon'}
                      </td>
                      <td className="p-4 font-semibold text-neutral-700">
                        {mess.seats !== null ? `${mess.seats} seats` : 'Coming soon'}
                      </td>
                      <td className="p-4 font-mono text-xs">
                        {mess.phone && mess.phone !== 'Contact information not provided' ? (
                          <span className="text-[#19B58A] font-bold">{mess.phone}</span>
                        ) : (
                          <span className="text-neutral-400 italic">Not provided</span>
                        )}
                      </td>
                      <td className="p-4 text-xs">
                        {mess.distanceKm !== null ? (
                          <span className="font-semibold text-neutral-800">{mess.distanceKm} km</span>
                        ) : (
                          <span className="italic text-neutral-400">Distance not configured</span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setEditingMess(JSON.parse(JSON.stringify(mess)))}
                            className="p-1.5 text-neutral-600 hover:text-[#304FFE] hover:bg-neutral-100 rounded-lg transition-colors"
                            title="Edit mess"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteConfirmId(mess.id)}
                            className="p-1.5 text-neutral-600 hover:text-red-600 hover:bg-neutral-100 rounded-lg transition-colors"
                            title="Delete mess"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: MANAGE CONTACT NUMBERS */}
        {activeTab === 'contacts' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#1B1B1B]">Manage & Verify Contact Numbers</h2>
              <p className="text-xs text-neutral-500">
                Direct phone lines allow students to verify seat availability in real time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {messes.map((mess) => (
                <div key={mess.id} className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#1B1B1B]">{mess.name}</h3>
                    <div className="text-xs font-mono mt-1">
                      {mess.phone && mess.phone !== 'Contact information not provided' ? (
                        <span className="text-[#19B58A] font-bold flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {mess.phone}
                        </span>
                      ) : (
                        <span className="text-neutral-400 italic">Contact information not provided</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingMess(JSON.parse(JSON.stringify(mess)))}
                    className="px-3 py-1.5 bg-white border border-neutral-300 hover:border-[#304FFE] hover:text-[#304FFE] text-xs font-bold rounded-xl transition-colors"
                  >
                    Edit Phone
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CONFIGURE DISTANCES */}
        {activeTab === 'distances' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#1B1B1B]">Configure Campus Distances</h2>
              <p className="text-xs text-neutral-500">
                Rule: Do not show fabricated distances. Display &quot;Distance not configured&quot; until a distance is entered.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {messes.map((mess) => (
                <div key={mess.id} className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#1B1B1B]">{mess.name}</h3>
                    <div className="text-xs text-neutral-500 mt-1">
                      Status:{' '}
                      {mess.distanceKm !== null ? (
                        <strong className="text-[#19B58A] font-bold">{mess.distanceKm} km from campus</strong>
                      ) : (
                        <span className="italic text-neutral-400">Distance not configured</span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingMess(JSON.parse(JSON.stringify(mess)))}
                    className="px-3 py-1.5 bg-white border border-neutral-300 hover:border-[#304FFE] hover:text-[#304FFE] text-xs font-bold rounded-xl transition-colors"
                  >
                    Set Distance
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: UPDATE ADDRESSES */}
        {activeTab === 'addresses' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-neutral-200 shadow-sm space-y-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#1B1B1B]">Update Mess Addresses &amp; Locations</h2>
              <p className="text-xs text-neutral-500">
                Addresses are used for Google Maps direction generation and student directions.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {messes.map((mess) => (
                <div key={mess.id} className="p-4 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-sm text-[#1B1B1B]">{mess.name}</h3>
                    <div className="text-xs text-neutral-600 mt-0.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#F4432D] shrink-0" />
                      <span>{mess.address}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setEditingMess(JSON.parse(JSON.stringify(mess)))}
                    className="px-3.5 py-1.5 bg-white border border-neutral-300 hover:border-[#304FFE] hover:text-[#304FFE] text-xs font-bold rounded-xl transition-colors self-start sm:self-auto"
                  >
                    Update Address
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* EDIT MESS MODAL */}
      {editingMess && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-5 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#1B1B1B]">Edit Mess Listing</h3>
                <span className="text-xs text-neutral-500">{editingMess.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setEditingMess(null)}
                className="p-2 text-neutral-400 hover:text-neutral-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Mess Name</label>
                <input
                  type="text"
                  value={editingMess.name}
                  onChange={(e) => setEditingMess({ ...editingMess, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Monthly Price (₹)</label>
                  <input
                    type="number"
                    value={editingMess.price ?? ''}
                    onChange={(e) =>
                      setEditingMess({
                        ...editingMess,
                        price: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                    placeholder="Leave empty for 'Details coming soon'"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Available Seats</label>
                  <input
                    type="number"
                    value={editingMess.seats ?? ''}
                    onChange={(e) =>
                      setEditingMess({
                        ...editingMess,
                        seats: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                    placeholder="Leave empty for 'Details coming soon'"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Contact Phone</label>
                  <input
                    type="text"
                    value={editingMess.phone}
                    onChange={(e) => setEditingMess({ ...editingMess, phone: e.target.value })}
                    placeholder="10 digit number or 'Contact information not provided'"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Distance (in km)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={editingMess.distanceKm ?? ''}
                    onChange={(e) =>
                      setEditingMess({
                        ...editingMess,
                        distanceKm: e.target.value ? Number(e.target.value) : null,
                      })
                    }
                    placeholder="Empty = 'Distance not configured'"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Full Address in Kasba Bawda</label>
                <input
                  type="text"
                  value={editingMess.address}
                  onChange={(e) => setEditingMess({ ...editingMess, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Speciality / Signature Dishes</label>
                <textarea
                  rows={2}
                  value={editingMess.speciality}
                  onChange={(e) => setEditingMess({ ...editingMess, speciality: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Promotional Badge</label>
                <input
                  type="text"
                  value={editingMess.promotionalBadge}
                  onChange={(e) => setEditingMess({ ...editingMess, promotionalBadge: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => setEditingMess(null)}
                  className="px-4 py-2.5 text-xs font-bold text-neutral-600 hover:text-neutral-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#304FFE] hover:bg-[#253fce] text-white text-xs font-extrabold uppercase rounded-xl shadow"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ADD NEW MESS MODAL */}
      {isAddingNew && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl my-8">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <h3 className="text-xl font-extrabold text-[#1B1B1B]">Add New Mess to Directory</h3>
              <button
                type="button"
                onClick={() => setIsAddingNew(false)}
                className="p-2 text-neutral-400 hover:text-neutral-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddNewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Mess Name *</label>
                <input
                  type="text"
                  value={newMessName}
                  onChange={(e) => setNewMessName(e.target.value)}
                  placeholder="e.g. Kolhapuri Swad Mess"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm focus:outline-none focus:border-[#F4432D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Monthly Price (₹)</label>
                  <input
                    type="number"
                    value={newMessPrice}
                    onChange={(e) => setNewMessPrice(e.target.value ? Number(e.target.value) : '')}
                    placeholder="2500"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Available Seats</label>
                  <input
                    type="number"
                    value={newMessSeats}
                    onChange={(e) => setNewMessSeats(e.target.value ? Number(e.target.value) : '')}
                    placeholder="15"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={newMessPhone}
                    onChange={(e) => setNewMessPhone(e.target.value)}
                    placeholder="10-digit number"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Distance (km)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newMessDistance}
                    onChange={(e) => setNewMessDistance(e.target.value ? Number(e.target.value) : '')}
                    placeholder="e.g. 0.8"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Address in Kasba Bawda</label>
                <input
                  type="text"
                  value={newMessAddress}
                  onChange={(e) => setNewMessAddress(e.target.value)}
                  placeholder="e.g. Near DYP College, Kasba Bawda, Kolhapur"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 uppercase mb-1">Speciality</label>
                <input
                  type="text"
                  value={newMessSpeciality}
                  onChange={(e) => setNewMessSpeciality(e.target.value)}
                  placeholder="e.g. Unlimited Chapati, Bhakri, Thecha, Varan Bhaat"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-100">
                <button
                  type="button"
                  onClick={() => setIsAddingNew(false)}
                  className="px-4 py-2.5 text-xs font-bold text-neutral-600 hover:text-neutral-900"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#F4432D] hover:bg-[#de3722] text-white text-xs font-extrabold uppercase rounded-xl shadow"
                >
                  Create Mess Listing
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION DIALOG */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#1B1B1B]">Confirm Delete Mess</h3>
            <p className="text-xs text-neutral-500">
              Are you sure you want to remove this mess listing from the student directory?
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 text-xs font-bold text-neutral-600 hover:text-neutral-900 bg-neutral-100 rounded-xl"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-5 py-2 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
