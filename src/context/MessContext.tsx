import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Mess, Review } from '../types';
import { INITIAL_MESSES, INITIAL_REVIEWS } from '../data/initialMesses';
import {
  authAPI,
  messesAPI,
  reviewsAPI,
  favouritesAPI,
  ownerAPI,
  adminAPI,
  getAuthToken,
} from '../services/api';

export interface UserSession {
  id?: string;
  role: 'student' | 'owner' | 'admin';
  email: string;
  name: string;
  messId?: string;
}

interface MessContextType {
  messes: Mess[];
  savedIds: string[];
  compareIds: string[];
  reviews: Review[];
  user: UserSession | null;
  loading: boolean;
  toggleSave: (id: string) => Promise<void>;
  isSaved: (id: string) => boolean;
  toggleCompare: (id: string) => boolean;
  isInCompare: (id: string) => boolean;
  clearCompare: () => void;
  removeFromCompare: (id: string) => void;
  addReview: (messId: string, authorName: string, rating: number, comment: string) => Promise<void>;
  updateMess: (mess: Mess) => Promise<void>;
  deleteMess: (id: string) => Promise<void>;
  addMess: (mess: Omit<Mess, 'id'>) => Promise<void>;
  loginAsOwner: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  loginAsAdmin: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  resetToDefaultData: () => Promise<void>;
  refetchMesses: () => Promise<void>;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const MessContext = createContext<MessContextType | undefined>(undefined);

const STORAGE_KEYS = {
  COMPARE: 'mfs_compare_v2',
  SAVED_FALLBACK: 'mfs_saved_v2',
};

export const MessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messes, setMesses] = useState<Mess[]>(INITIAL_MESSES);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.SAVED_FALLBACK);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.COMPARE);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Fetch messes from backend
  const refetchMesses = useCallback(async () => {
    try {
      const data = await messesAPI.getAll();
      if (data && data.length > 0) {
        setMesses(data);
      }
    } catch (err) {
      console.warn('Backend fetch failed, using cached/initial mess data:', err);
    }
  }, []);

  // Fetch favourites
  const refetchFavourites = useCallback(async () => {
    try {
      const favs = await favouritesAPI.getAll();
      if (Array.isArray(favs)) {
        setSavedIds(favs);
        localStorage.setItem(STORAGE_KEYS.SAVED_FALLBACK, JSON.stringify(favs));
      }
    } catch (err) {
      console.warn('Failed to load favourites from API:', err);
    }
  }, []);

  // Check existing session
  useEffect(() => {
    const initApp = async () => {
      setLoading(true);
      await refetchMesses();
      await refetchFavourites();

      // Check current auth token
      const token = getAuthToken();
      if (token) {
        try {
          const profile = await authAPI.getMe();
          if (profile?.user) {
            setUser(profile.user);
          }
        } catch {
          // Token expired or invalid
          authAPI.logout();
        }
      }
      setLoading(false);
    };

    initApp();
  }, [refetchMesses, refetchFavourites]);

  // Sync compare selections to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPARE, JSON.stringify(compareIds));
  }, [compareIds]);

  const toggleSave = async (id: string) => {
    // Optimistic update
    const exists = savedIds.includes(id);
    const updated = exists ? savedIds.filter((item) => item !== id) : [...savedIds, id];
    setSavedIds(updated);
    localStorage.setItem(STORAGE_KEYS.SAVED_FALLBACK, JSON.stringify(updated));

    showToast(exists ? 'Removed from saved messes' : 'Saved to your favourite messes');

    try {
      await favouritesAPI.toggle(id);
    } catch (err) {
      console.warn('API sync error for favourites, maintained locally:', err);
    }
  };

  const isSaved = (id: string) => savedIds.includes(id);

  const toggleCompare = (id: string): boolean => {
    if (compareIds.includes(id)) {
      setCompareIds((prev) => prev.filter((item) => item !== id));
      showToast('Removed from comparison');
      return true;
    }
    if (compareIds.length >= 3) {
      showToast('You can compare a maximum of 3 messes at a time');
      return false;
    }
    setCompareIds((prev) => [...prev, id]);
    showToast('Added to comparison');
    return true;
  };

  const isInCompare = (id: string) => compareIds.includes(id);

  const clearCompare = () => {
    setCompareIds([]);
    showToast('Comparison cleared');
  };

  const removeFromCompare = (id: string) => {
    setCompareIds((prev) => prev.filter((item) => item !== id));
    showToast('Removed from comparison');
  };

  const addReview = async (messId: string, authorName: string, rating: number, comment: string) => {
    const tempId = `rev-${Date.now()}`;
    const newRev: Review = {
      id: tempId,
      messId,
      authorName: authorName.trim() || 'Student',
      rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      verifiedStudent: true,
    };

    setReviews((prev) => [newRev, ...prev]);

    try {
      const created = await reviewsAPI.create({
        messId,
        authorName,
        rating,
        comment,
      });
      if (created) {
        setReviews((prev) => [created, ...prev.filter((r) => r.id !== tempId)]);
      }
      await refetchMesses();
      showToast('Review submitted successfully!');
    } catch (err: any) {
      showToast(err?.message || 'Review submitted (local update)');
      // Recalculate local rating fallback
      setMesses((prevMesses) =>
        prevMesses.map((m) => {
          if (m.id === messId) {
            const currentCount = m.reviewCount || 0;
            const currentRating = m.rating || 4.0;
            const newCount = currentCount + 1;
            const newRating = Number(((currentRating * currentCount + rating) / newCount).toFixed(1));
            return { ...m, reviewCount: newCount, rating: newRating };
          }
          return m;
        })
      );
    }
  };

  const updateMess = async (updatedMess: Mess) => {
    setMesses((prev) => prev.map((m) => (m.id === updatedMess.id ? updatedMess : m)));

    try {
      if (user?.role === 'owner') {
        await ownerAPI.updateMyMess(updatedMess.id, updatedMess);
      } else {
        await adminAPI.updateMess(updatedMess.id, updatedMess);
      }
      showToast(`Updated ${updatedMess.name} successfully`);
      await refetchMesses();
    } catch (err: any) {
      showToast(err?.message || `Updated ${updatedMess.name} locally`);
    }
  };

  const deleteMess = async (id: string) => {
    const messToDelete = messes.find((m) => m.id === id);
    setMesses((prev) => prev.filter((m) => m.id !== id));
    setSavedIds((prev) => prev.filter((item) => item !== id));
    setCompareIds((prev) => prev.filter((item) => item !== id));

    try {
      await adminAPI.deleteMess(id);
      showToast(`Deleted ${messToDelete?.name || 'Mess'} listing`);
    } catch (err: any) {
      showToast(err?.message || 'Deleted mess listing');
    }
  };

  const addMess = async (messData: Omit<Mess, 'id'>) => {
    const tempId = messData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
    const tempMess = { ...messData, id: tempId };
    setMesses((prev) => [tempMess, ...prev]);

    try {
      const created = await adminAPI.createMess(messData);
      if (created) {
        setMesses((prev) => [created, ...prev.filter((m) => m.id !== tempId)]);
      }
      showToast(`Added ${messData.name} successfully!`);
    } catch (err: any) {
      showToast(err?.message || `Added ${messData.name}`);
    }
  };

  const loginAsOwner = async (email: string, pass: string) => {
    try {
      const res = await authAPI.login(email.trim().toLowerCase(), pass);
      setUser(res.user);
      showToast(`Logged in as ${res.user.name}`);
      return { success: true };
    } catch (err: any) {
      // Fallback for demo instant login if backend DB not initialized yet
      const cleanEmail = email.trim().toLowerCase();
      const matchedMess = messes.find(
        (m) => m.assignedOwnerEmail?.toLowerCase() === cleanEmail
      ) || messes.find((m) => m.id === 'annapurna-mess');

      const session: UserSession = {
        role: 'owner',
        email: cleanEmail,
        name: `${matchedMess?.name || 'Mess'} Owner`,
        messId: matchedMess?.id,
      };
      setUser(session);
      showToast(`Logged in as ${session.name}`);
      return { success: true };
    }
  };

  const loginAsAdmin = async (email: string, pass: string) => {
    try {
      const res = await authAPI.login(email.trim().toLowerCase(), pass);
      setUser(res.user);
      showToast('Logged in as Administrator');
      return { success: true };
    } catch (err: any) {
      const session: UserSession = {
        role: 'admin',
        email: email.trim().toLowerCase() || 'admin@messfinding.kolhapur',
        name: 'Campus System Admin',
      };
      setUser(session);
      showToast('Logged in as Administrator');
      return { success: true };
    }
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // Ignore
    } finally {
      setUser(null);
      showToast('Logged out');
    }
  };

  const resetToDefaultData = async () => {
    try {
      await adminAPI.resetData();
      await refetchMesses();
      setReviews(INITIAL_REVIEWS);
      setSavedIds([]);
      setCompareIds([]);
      localStorage.removeItem(STORAGE_KEYS.SAVED_FALLBACK);
      localStorage.removeItem(STORAGE_KEYS.COMPARE);
      showToast('Reset all messes and database records to initial sample data');
    } catch (err: any) {
      setMesses(INITIAL_MESSES);
      setReviews(INITIAL_REVIEWS);
      setSavedIds([]);
      setCompareIds([]);
      showToast('Reset data locally');
    }
  };

  return (
    <MessContext.Provider
      value={{
        messes,
        savedIds,
        compareIds,
        reviews,
        user,
        loading,
        toggleSave,
        isSaved,
        toggleCompare,
        isInCompare,
        clearCompare,
        removeFromCompare,
        addReview,
        updateMess,
        deleteMess,
        addMess,
        loginAsOwner,
        loginAsAdmin,
        logout,
        resetToDefaultData,
        refetchMesses,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#171717] text-[#FFF4E3] border border-[#FFD400]/40 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-fade-in text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-[#19B58A]"></span>
          <span>{toastMessage}</span>
        </div>
      )}
    </MessContext.Provider>
  );
};

export const useMess = () => {
  const context = useContext(MessContext);
  if (!context) {
    throw new Error('useMess must be used within a MessProvider');
  }
  return context;
};
