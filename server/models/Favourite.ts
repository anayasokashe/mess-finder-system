import mongoose, { Document, Schema } from 'mongoose';

export interface IFavourite extends Document {
  id: string;
  userId: string;
  messId: string;
  createdAt: Date;
  updatedAt: Date;
}

const FavouriteSchema = new Schema<IFavourite>(
  {
    id: { type: String, required: true, unique: true },
    userId: { type: String, required: true, index: true },
    messId: { type: String, required: true, index: true },
  },
  { timestamps: true }
);

FavouriteSchema.index({ userId: 1, messId: 1 }, { unique: true });

export const FavouriteModel = mongoose.models.Favourite || mongoose.model<IFavourite>('Favourite', FavouriteSchema);
