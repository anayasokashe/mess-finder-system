import mongoose, { Document, Schema } from 'mongoose';

export interface IMess extends Document {
  id: string;
  name: string;
  price: number | null;
  rating: number | null;
  reviewCount: number;
  seats: number | null;
  phone: string;
  address: string;
  area: string;
  speciality: string;
  foodTags: string[];
  promotionalBadge: string;
  isMaharashtrian: boolean;
  cuisineType: string;
  distanceKm: number | null;
  image: string;
  accentColor: string;
  assignedOwnerEmail?: string;
  timings?: {
    breakfast?: string;
    lunch: string;
    dinner: string;
  } | null;
  weeklyMenu: Array<{
    day: string;
    breakfast: string;
    lunch: string;
    dinner: string;
    isSpecial?: boolean;
    nonVegOptions?: string;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const MessSchema = new Schema<IMess>(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    price: { type: Number, default: null },
    rating: { type: Number, default: null },
    reviewCount: { type: Number, default: 0 },
    seats: { type: Number, default: null },
    phone: { type: String, default: 'Contact information not provided' },
    address: { type: String, default: 'Kasba Bawda, Kolhapur' },
    area: { type: String, default: 'Kasba Bawda, Kolhapur' },
    speciality: { type: String, default: 'Maharashtrian Thali' },
    foodTags: [{ type: String }],
    promotionalBadge: { type: String, default: '' },
    isMaharashtrian: { type: Boolean, default: true },
    cuisineType: { type: String, default: 'pure-veg' },
    distanceKm: { type: Number, default: null },
    image: { type: String, default: '' },
    accentColor: { type: String, default: '#F4432D' },
    assignedOwnerEmail: { type: String, default: null },
    timings: {
      breakfast: { type: String },
      lunch: { type: String, default: '11:30 AM – 3:00 PM' },
      dinner: { type: String, default: '7:30 PM – 10:30 PM' },
    },
    weeklyMenu: [
      {
        day: { type: String, required: true },
        breakfast: { type: String, default: '' },
        lunch: { type: String, default: '' },
        dinner: { type: String, default: '' },
        isSpecial: { type: Boolean, default: false },
        nonVegOptions: { type: String },
      },
    ],
  },
  { timestamps: true }
);

export const MessModel = mongoose.models.Mess || mongoose.model<IMess>('Mess', MessSchema);
