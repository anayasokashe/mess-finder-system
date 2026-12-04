import { Mess, Review } from '../types';

const TOKEN_KEY = 'mfs_auth_token_v2';
const GUEST_ID_KEY = 'mfs_guest_id_v2';

// Ensure a consistent guest ID for unauthenticated visitors
const getGuestId = () => {
  let guestId = localStorage.getItem(GUEST_ID_KEY);
  if (!guestId) {
    guestId = 'guest-' + Date.now() + '-' + Math.random().toString(36).substring(2, 8);
    localStorage.setItem(GUEST_ID_KEY, guestId);
  }
  return guestId;
};

export const setAuthToken = (token: string | null) => {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
};

export const getAuthToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

async function apiFetch<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = getAuthToken();
  const guestId = getGuestId();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'x-guest-id': guestId,
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(endpoint, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMsg = data?.error || `Request failed with status ${response.status}`;
    throw new Error(errorMsg);
  }

  return data as T;
}

export const authAPI = {
  login: async (email: string, password: string) => {
    const res = await apiFetch<{ token: string; user: any; message: string }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setAuthToken(res.token);
    return res;
  },

  register: async (userData: { name: string; email: string; password: string; role?: string; messId?: string }) => {
    const res = await apiFetch<{ token: string; user: any; message: string }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    setAuthToken(res.token);
    return res;
  },

  getMe: async () => {
    return apiFetch<{ user: any }>('/api/auth/me');
  },

  logout: async () => {
    try {
      await apiFetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setAuthToken(null);
    }
  },
};

export const messesAPI = {
  getAll: async (params?: { q?: string; cuisine?: string; maxPrice?: number; minSeats?: number; sortBy?: string }) => {
    const query = new URLSearchParams();
    if (params?.q) query.set('q', params.q);
    if (params?.cuisine && params.cuisine !== 'all') query.set('cuisine', params.cuisine);
    if (params?.maxPrice) query.set('maxPrice', String(params.maxPrice));
    if (params?.minSeats) query.set('minSeats', String(params.minSeats));
    if (params?.sortBy) query.set('sortBy', params.sortBy);

    const qs = query.toString();
    const url = `/api/messes${qs ? `?${qs}` : ''}`;
    const res = await apiFetch<{ count: number; data: Mess[] }>(url);
    return res.data;
  },

  getById: async (id: string) => {
    const res = await apiFetch<{ data: Mess }>(`/api/messes/${id}`);
    return res.data;
  },
};

export const reviewsAPI = {
  getByMess: async (messId: string) => {
    const res = await apiFetch<{ count: number; data: Review[] }>(`/api/reviews/mess/${messId}`);
    return res.data;
  },

  create: async (reviewData: { messId: string; authorName: string; rating: number; comment: string }) => {
    const res = await apiFetch<{ message: string; data: Review }>('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    });
    return res.data;
  },
};

export const favouritesAPI = {
  getAll: async () => {
    const res = await apiFetch<{ data: string[] }>('/api/favourites');
    return res.data;
  },

  toggle: async (messId: string) => {
    const res = await apiFetch<{ message: string; saved: boolean; messId: string }>('/api/favourites/toggle', {
      method: 'POST',
      body: JSON.stringify({ messId }),
    });
    return res;
  },
};

export const ownerAPI = {
  getMyMess: async () => {
    const res = await apiFetch<{ data: Mess }>('/api/owner/my-mess');
    return res.data;
  },

  updateMyMess: async (id: string, messData: Partial<Mess>) => {
    const res = await apiFetch<{ message: string; data: Mess }>(`/api/owner/mess/${id}`, {
      method: 'PUT',
      body: JSON.stringify(messData),
    });
    return res.data;
  },

  createMess: async (messData: Partial<Mess>) => {
    const res = await apiFetch<{ message: string; data: Mess }>('/api/owner/mess', {
      method: 'POST',
      body: JSON.stringify(messData),
    });
    return res.data;
  },
};

export const adminAPI = {
  getStats: async () => {
    const res = await apiFetch<{ data: any }>('/api/admin/stats');
    return res.data;
  },

  createMess: async (messData: Partial<Mess>) => {
    const res = await apiFetch<{ message: string; data: Mess }>('/api/admin/messes', {
      method: 'POST',
      body: JSON.stringify(messData),
    });
    return res.data;
  },

  updateMess: async (id: string, messData: Partial<Mess>) => {
    const res = await apiFetch<{ message: string; data: Mess }>(`/api/admin/messes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(messData),
    });
    return res.data;
  },

  deleteMess: async (id: string) => {
    const res = await apiFetch<{ message: string }>(`/api/admin/messes/${id}`, {
      method: 'DELETE',
    });
    return res;
  },

  setDistance: async (id: string, distanceKm: number | null) => {
    const res = await apiFetch<{ message: string; data: Mess }>(`/api/admin/messes/${id}/distance`, {
      method: 'PUT',
      body: JSON.stringify({ distanceKm }),
    });
    return res.data;
  },

  getUsers: async () => {
    const res = await apiFetch<{ count: number; data: any[] }>('/api/admin/users');
    return res.data;
  },

  deleteUser: async (id: string) => {
    const res = await apiFetch<{ message: string }>(`/api/admin/users/${id}`, {
      method: 'DELETE',
    });
    return res;
  },

  resetData: async () => {
    const res = await apiFetch<{ message: string }>('/api/admin/reset-data', {
      method: 'POST',
    });
    return res;
  },
};
