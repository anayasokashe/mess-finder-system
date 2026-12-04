import mongoose, { Document, Schema } from 'mongoose';

export interface IReview extends Document {
  id: string;
  messId: string;
  userId?: string;
  authorName: string;
  rating: number;
  comment: string;
  date: string;
  verifiedStudent: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>(
  {
    id: { type: String, required: true, unique: true },
    messId: { type: String, required: true, index: true },
    userId: { type: String, default: null },
    authorName: { type: String, required: true, trim: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    verifiedStudent: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const ReviewModel = mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema);
