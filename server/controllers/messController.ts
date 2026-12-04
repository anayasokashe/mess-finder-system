import { Request, Response } from 'express';
import { dbStorage } from '../config/db';

export const getAllMesses = async (req: Request, res: Response) => {
  try {
    const { q, cuisine, maxPrice, minSeats, sortBy = 'rating' } = req.query;

    let messes = await dbStorage.getMesses();

    // Search query filter
    if (q && typeof q === 'string' && q.trim()) {
      const searchTerm = q.trim().toLowerCase();
      messes = messes.filter((mess: any) => {
        const matchName = mess.name?.toLowerCase().includes(searchTerm);
        const matchAddr = mess.address?.toLowerCase().includes(searchTerm);
        const matchArea = mess.area?.toLowerCase().includes(searchTerm);
        const matchSpec = mess.speciality?.toLowerCase().includes(searchTerm);
        const matchTags = mess.foodTags?.some((t: string) => t.toLowerCase().includes(searchTerm));
        const matchBadge = mess.promotionalBadge?.toLowerCase().includes(searchTerm);
        return matchName || matchAddr || matchArea || matchSpec || matchTags || matchBadge;
      });
    }

    // Cuisine filter
    if (cuisine && typeof cuisine === 'string' && cuisine !== 'all') {
      messes = messes.filter((mess: any) => {
        if (mess.cuisineType === cuisine) return true;
        return mess.foodTags?.some((t: string) =>
          t.toLowerCase().replace(/[^a-z0-9]/g, '').includes(cuisine.replace(/[^a-z0-9]/g, ''))
        );
      });
    }

    // Max Budget filter
    if (maxPrice && !isNaN(Number(maxPrice))) {
      const maxBudget = Number(maxPrice);
      messes = messes.filter((mess: any) => {
        if (mess.price === null) return true; // keep coming soon
        return mess.price <= maxBudget;
      });
    }

    // Min Seats filter
    if (minSeats && !isNaN(Number(minSeats))) {
      const seatsThreshold = Number(minSeats);
      if (seatsThreshold > 0) {
        messes = messes.filter((mess: any) => mess.seats !== null && mess.seats >= seatsThreshold);
      }
    }

    // Sorting
    messes = [...messes].sort((a: any, b: any) => {
      if (sortBy === 'rating') {
        const rateA = a.rating ?? -1;
        const rateB = b.rating ?? -1;
        return rateB - rateA;
      }
      if (sortBy === 'price-asc') {
        const priceA = a.price ?? 999999;
        const priceB = b.price ?? 999999;
        return priceA - priceB;
      }
      if (sortBy === 'price-desc') {
        const priceA = a.price ?? -1;
        const priceB = b.price ?? -1;
        return priceB - priceA;
      }
      if (sortBy === 'distance') {
        const distA = a.distanceKm ?? 999999;
        const distB = b.distanceKm ?? 999999;
        return distA - distB;
      }
      return 0;
    });

    return res.status(200).json({
      count: messes.length,
      data: messes,
    });
  } catch (err: any) {
    console.error('Error fetching messes:', err);
    return res.status(500).json({ error: 'Internal server error while fetching messes.' });
  }
};

export const getMessById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const mess = await dbStorage.getMessById(id);

    if (!mess) {
      return res.status(404).json({ error: 'Mess listing not found.' });
    }

    return res.status(200).json({ data: mess });
  } catch (err: any) {
    console.error('Error fetching mess detail:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};
