import { Response } from 'express';
import { dbStorage } from '../config/db';
import { AuthRequest } from '../middleware/auth';

export const getReviewsByMess = async (req: AuthRequest, res: Response) => {
  try {
    const { messId } = req.params;
    const reviews = await dbStorage.getReviewsByMessId(messId);
    return res.status(200).json({ count: reviews.length, data: reviews });
  } catch (err: any) {
    console.error('Error fetching reviews:', err);
    return res.status(500).json({ error: 'Internal server error while fetching reviews.' });
  }
};

export const createReview = async (req: AuthRequest, res: Response) => {
  try {
    const { messId, authorName, rating, comment } = req.body;

    if (!messId) {
      return res.status(400).json({ error: 'Mess ID is required.' });
    }

    if (!authorName || !authorName.trim()) {
      return res.status(400).json({ error: 'Reviewer name is required.' });
    }

    const numRating = Number(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) {
      return res.status(400).json({ error: 'Rating must be an integer between 1 and 5.' });
    }

    if (!comment || comment.trim().length < 5) {
      return res.status(400).json({ error: 'Review comment must be at least 5 characters long.' });
    }

    const newReview = await dbStorage.createReview({
      messId,
      userId: req.user?.id || null,
      authorName: authorName.trim(),
      rating: numRating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      verifiedStudent: true,
    });

    return res.status(201).json({
      message: 'Review posted successfully.',
      data: newReview,
    });
  } catch (err: any) {
    console.error('Error creating review:', err);
    return res.status(500).json({ error: 'Internal server error while posting review.' });
  }
};
