export interface MealTimings {
  breakfast?: string;
  lunch: string;
  dinner: string;
}

export interface DayMenu {
  day: string; // Monday, Tuesday, etc.
  breakfast: string;
  lunch: string;
  dinner: string;
  isSpecial?: boolean;
  nonVegOptions?: string;
}

export interface Review {
  id: string;
  messId: string;
  authorName: string;
  rating: number; // 1 to 5
  comment: string;
  date: string;
  verifiedStudent?: boolean;
}

export interface Mess {
  id: string;
  name: string;
  price: number | null; // null if "Details coming soon"
  rating: number | null; // null if "Details coming soon"
  reviewCount: number;
  seats: number | null; // null if "Details coming soon"
  phone: string; // "Contact information not provided" or valid 10-digit number
  address: string; // "Details coming soon" or real address
  area: string; // Kasba Bawda, Kolhapur
  speciality: string; // "Details coming soon" or dish
  foodTags: string[];
  promotionalBadge: string; // "Most Popular", "Best Unlimited Thali", etc.
  isMaharashtrian: boolean;
  timings: MealTimings | null;
  weeklyMenu: DayMenu[];
  cuisineType: 'pure-veg' | 'veg-nonveg' | 'unlimited-thali' | 'kolhapuri-special';
  distanceKm: number | null; // null means "Distance not configured"
  image: string;
  accentColor: string; // For card accents (#F4432D, #FFD400, #19B58A, #304FFE, etc.)
  assignedOwnerEmail?: string;
}

export type SortOption = 'rating' | 'price-asc' | 'price-desc' | 'distance';
