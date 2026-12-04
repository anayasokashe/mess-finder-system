import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { INITIAL_MESSES_SEED, INITIAL_USERS_SEED, INITIAL_REVIEWS_SEED } from '../data/seedData';
import { MessModel } from '../models/Mess';
import { UserModel } from '../models/User';
import { ReviewModel } from '../models/Review';
import { FavouriteModel } from '../models/Favourite';

let isMongoConnected = false;

// Fallback in-memory/file storage
interface LocalDatabase {
  users: any[];
  messes: any[];
  reviews: any[];
  favourites: any[];
}

const LOCAL_DB_PATH = path.resolve(process.cwd(), 'data', 'local-db.json');

const loadLocalDb = (): LocalDatabase => {
  try {
    if (fs.existsSync(LOCAL_DB_PATH)) {
      const data = fs.readFileSync(LOCAL_DB_PATH, 'utf-8');
      return JSON.parse(data);
    }
  } catch (err) {
    console.error('Error reading local db file:', err);
  }

  // Initial seed
  const seededUsers = INITIAL_USERS_SEED.map((u) => ({
    ...u,
    password: bcrypt.hashSync(u.password, 10),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));

  const initialDb: LocalDatabase = {
    users: seededUsers,
    messes: JSON.parse(JSON.stringify(INITIAL_MESSES_SEED)),
    reviews: JSON.parse(JSON.stringify(INITIAL_REVIEWS_SEED)),
    favourites: [],
  };

  saveLocalDb(initialDb);
  return initialDb;
};

const saveLocalDb = (data: LocalDatabase) => {
  try {
    const dir = path.dirname(LOCAL_DB_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving local db file:', err);
  }
};

let localDb: LocalDatabase = loadLocalDb();

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mess-finding-system';

  try {
    console.log(`Connecting to MongoDB at: ${uri}...`);
    // 3 second timeout for fast fallback in preview container
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });

    isMongoConnected = true;
    console.log('MongoDB successfully connected!');

    // Seed MongoDB collections if empty
    await seedMongoDB();
  } catch (err: any) {
    isMongoConnected = false;
    console.warn(`MongoDB not available (${err?.message || 'timeout'}). Running with local database fallback.`);
    console.log('To connect MongoDB, configure MONGODB_URI in your .env file.');
  }
};

const seedMongoDB = async () => {
  try {
    const messCount = await MessModel.countDocuments();
    if (messCount === 0) {
      console.log('Seeding initial messes to MongoDB...');
      await MessModel.insertMany(INITIAL_MESSES_SEED);
    }

    const userCount = await UserModel.countDocuments();
    if (userCount === 0) {
      console.log('Seeding initial users to MongoDB...');
      for (const u of INITIAL_USERS_SEED) {
        const hashedPassword = await bcrypt.hash(u.password, 10);
        await UserModel.create({
          ...u,
          password: hashedPassword,
        });
      }
    }

    const reviewCount = await ReviewModel.countDocuments();
    if (reviewCount === 0) {
      console.log('Seeding initial reviews to MongoDB...');
      await ReviewModel.insertMany(INITIAL_REVIEWS_SEED);
    }
  } catch (err) {
    console.error('Error seeding MongoDB:', err);
  }
};

// Unified Data Access Layer (uses Mongoose when connected, fallback when offline)
export const dbStorage = {
  isMongoDB: () => isMongoConnected,

  // USERS
  getUsers: async () => {
    if (isMongoConnected) {
      return UserModel.find({}, { password: 0 });
    }
    return localDb.users.map(({ password, ...u }) => u);
  },

  getUserByEmail: async (email: string) => {
    const clean = email.trim().toLowerCase();
    if (isMongoConnected) {
      return UserModel.findOne({ email: clean });
    }
    return localDb.users.find((u) => u.email.toLowerCase() === clean) || null;
  },

  getUserById: async (id: string) => {
    if (isMongoConnected) {
      return UserModel.findOne({ id });
    }
    return localDb.users.find((u) => u.id === id) || null;
  },

  createUser: async (userData: any) => {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const id = userData.id || `usr-${Date.now()}`;
    const newUser = {
      ...userData,
      id,
      email: userData.email.trim().toLowerCase(),
      password: hashedPassword,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (isMongoConnected) {
      const created = await UserModel.create(newUser);
      return created;
    }

    localDb.users.push(newUser);
    saveLocalDb(localDb);
    const { password, ...safeUser } = newUser;
    return safeUser;
  },

  deleteUser: async (id: string) => {
    if (isMongoConnected) {
      await UserModel.deleteOne({ id });
      return true;
    }
    localDb.users = localDb.users.filter((u) => u.id !== id);
    saveLocalDb(localDb);
    return true;
  },

  // MESSES
  getMesses: async () => {
    if (isMongoConnected) {
      return MessModel.find({}).sort({ rating: -1 });
    }
    return localDb.messes;
  },

  getMessById: async (id: string) => {
    if (isMongoConnected) {
      return MessModel.findOne({ id });
    }
    return localDb.messes.find((m) => m.id === id) || null;
  },

  createMess: async (messData: any) => {
    const id =
      messData.id ||
      messData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now();
    const newMess = {
      ...messData,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (isMongoConnected) {
      return MessModel.create(newMess);
    }

    localDb.messes.unshift(newMess);
    saveLocalDb(localDb);
    return newMess;
  },

  updateMess: async (id: string, updateData: any) => {
    if (isMongoConnected) {
      return MessModel.findOneAndUpdate({ id }, { $set: updateData }, { new: true });
    }

    const idx = localDb.messes.findIndex((m) => m.id === id);
    if (idx === -1) return null;
    localDb.messes[idx] = { ...localDb.messes[idx], ...updateData, updatedAt: new Date().toISOString() };
    saveLocalDb(localDb);
    return localDb.messes[idx];
  },

  deleteMess: async (id: string) => {
    if (isMongoConnected) {
      await MessModel.deleteOne({ id });
      await ReviewModel.deleteMany({ messId: id });
      await FavouriteModel.deleteMany({ messId: id });
      return true;
    }

    localDb.messes = localDb.messes.filter((m) => m.id !== id);
    localDb.reviews = localDb.reviews.filter((r) => r.messId !== id);
    localDb.favourites = localDb.favourites.filter((f) => f.messId !== id);
    saveLocalDb(localDb);
    return true;
  },

  // REVIEWS
  getAllReviews: async () => {
    if (isMongoConnected) {
      return ReviewModel.find({}).sort({ createdAt: -1 });
    }
    return localDb.reviews;
  },

  getReviewsByMessId: async (messId: string) => {
    if (isMongoConnected) {
      return ReviewModel.find({ messId }).sort({ createdAt: -1 });
    }
    return localDb.reviews.filter((r) => r.messId === messId);
  },

  createReview: async (reviewData: any) => {
    const id = reviewData.id || `rev-${Date.now()}`;
    const newReview = {
      ...reviewData,
      id,
      date: reviewData.date || new Date().toISOString().split('T')[0],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    if (isMongoConnected) {
      const created = await ReviewModel.create(newReview);
      // Recalculate mess rating
      const messReviews = await ReviewModel.find({ messId: reviewData.messId });
      const count = messReviews.length;
      const total = messReviews.reduce((sum, r) => sum + r.rating, 0);
      const avg = Number((total / count).toFixed(1));
      await MessModel.findOneAndUpdate({ id: reviewData.messId }, { reviewCount: count, rating: avg });
      return created;
    }

    localDb.reviews.unshift(newReview);
    // Recalculate in localDb
    const messReviews = localDb.reviews.filter((r) => r.messId === reviewData.messId);
    const count = messReviews.length;
    const total = messReviews.reduce((sum, r) => sum + r.rating, 0);
    const avg = Number((total / count).toFixed(1));
    const messIdx = localDb.messes.findIndex((m) => m.id === reviewData.messId);
    if (messIdx !== -1) {
      localDb.messes[messIdx].reviewCount = count;
      localDb.messes[messIdx].rating = avg;
    }
    saveLocalDb(localDb);
    return newReview;
  },

  // FAVOURITES
  getFavouritesByUserId: async (userId: string) => {
    if (isMongoConnected) {
      const favs = await FavouriteModel.find({ userId });
      return favs.map((f) => f.messId);
    }
    return localDb.favourites.filter((f) => f.userId === userId).map((f) => f.messId);
  },

  toggleFavourite: async (userId: string, messId: string) => {
    if (isMongoConnected) {
      const exists = await FavouriteModel.findOne({ userId, messId });
      if (exists) {
        await FavouriteModel.deleteOne({ userId, messId });
        return { saved: false };
      } else {
        await FavouriteModel.create({
          id: `fav-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          userId,
          messId,
        });
        return { saved: true };
      }
    }

    const idx = localDb.favourites.findIndex((f) => f.userId === userId && f.messId === messId);
    if (idx !== -1) {
      localDb.favourites.splice(idx, 1);
      saveLocalDb(localDb);
      return { saved: false };
    } else {
      localDb.favourites.push({
        id: `fav-${Date.now()}`,
        userId,
        messId,
        createdAt: new Date().toISOString(),
      });
      saveLocalDb(localDb);
      return { saved: true };
    }
  },

  // RESET TO DEFAULT SEED
  resetData: async () => {
    if (isMongoConnected) {
      await MessModel.deleteMany({});
      await UserModel.deleteMany({});
      await ReviewModel.deleteMany({});
      await FavouriteModel.deleteMany({});
      await seedMongoDB();
      return true;
    }

    const seededUsers = INITIAL_USERS_SEED.map((u) => ({
      ...u,
      password: bcrypt.hashSync(u.password, 10),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }));

    localDb = {
      users: seededUsers,
      messes: JSON.parse(JSON.stringify(INITIAL_MESSES_SEED)),
      reviews: JSON.parse(JSON.stringify(INITIAL_REVIEWS_SEED)),
      favourites: [],
    };
    saveLocalDb(localDb);
    return true;
  },
};
