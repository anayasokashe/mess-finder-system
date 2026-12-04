import { Response } from 'express';
import { dbStorage } from '../config/db';
import { AuthRequest } from '../middleware/auth';

export const getFavourites = async (req: AuthRequest, res: Response) => {
  try {
    // If authenticated, use req.user.id; if guest, can pass client identifier in headers or body
    const userId = req.user?.id || (req.headers['x-guest-id'] as string) || 'guest-session';
    const savedIds = await dbStorage.getFavouritesByUserId(userId);
    return res.status(200).json({ data: savedIds });
  } catch (err: any) {
    console.error('Error fetching favourites:', err);
    return res.status(500).json({ error: 'Internal server error while fetching saved messes.' });
  }
};

export const toggleFavourite = async (req: AuthRequest, res: Response) => {
  try {
    const { messId } = req.body;
    if (!messId) {
      return res.status(400).json({ error: 'Mess ID is required.' });
    }

    const userId = req.user?.id || (req.headers['x-guest-id'] as string) || 'guest-session';
    const result = await dbStorage.toggleFavourite(userId, messId);

    return res.status(200).json({
      message: result.saved ? 'Mess saved to favourites.' : 'Mess removed from favourites.',
      saved: result.saved,
      messId,
    });
  } catch (err: any) {
    console.error('Error toggling favourite:', err);
    return res.status(500).json({ error: 'Internal server error while updating favourites.' });
  }
};
