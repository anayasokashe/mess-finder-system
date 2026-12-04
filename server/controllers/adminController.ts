import { Response } from 'express';
import { dbStorage } from '../config/db';
import { AuthRequest } from '../middleware/auth';

export const getStats = async (_req: AuthRequest, res: Response) => {
  try {
    const messes = await dbStorage.getMesses();
    const reviews = await dbStorage.getAllReviews();
    const users = await dbStorage.getUsers();

    const verifiedContacts = messes.filter(
      (m: any) => m.phone && m.phone !== 'Contact information not provided'
    ).length;

    const configuredDistances = messes.filter((m: any) => m.distanceKm !== null).length;
    const ownersCount = users.filter((u: any) => u.role === 'owner').length;
    const studentsCount = users.filter((u: any) => u.role === 'student').length;

    return res.status(200).json({
      data: {
        totalMesses: messes.length,
        totalReviews: reviews.length,
        totalUsers: users.length,
        totalOwners: ownersCount,
        totalStudents: studentsCount,
        verifiedContacts,
        configuredDistances,
        databaseMode: dbStorage.isMongoDB() ? 'MongoDB Connected' : 'Local Sandbox Store',
      },
    });
  } catch (err: any) {
    console.error('Error fetching admin stats:', err);
    return res.status(500).json({ error: 'Internal server error while fetching statistics.' });
  }
};

export const createMessAdmin = async (req: AuthRequest, res: Response) => {
  try {
    const newMess = await dbStorage.createMess(req.body);
    return res.status(201).json({
      message: 'Mess created successfully by admin.',
      data: newMess,
    });
  } catch (err: any) {
    console.error('Error creating mess via admin:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

export const updateMessAdmin = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const updated = await dbStorage.updateMess(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Mess not found.' });
    }
    return res.status(200).json({
      message: 'Mess updated successfully.',
      data: updated,
    });
  } catch (err: any) {
    console.error('Error updating mess via admin:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

export const deleteMessAdmin = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await dbStorage.deleteMess(id);
    return res.status(200).json({ message: 'Mess deleted successfully.' });
  } catch (err: any) {
    console.error('Error deleting mess via admin:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

export const setDistanceAdmin = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const { distanceKm } = req.body;

    const parsedDistance = distanceKm === '' || distanceKm === null ? null : Number(distanceKm);
    const updated = await dbStorage.updateMess(id, { distanceKm: parsedDistance });

    if (!updated) {
      return res.status(404).json({ error: 'Mess not found.' });
    }

    return res.status(200).json({
      message: 'Distance updated successfully.',
      data: updated,
    });
  } catch (err: any) {
    console.error('Error setting distance via admin:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

export const getUsersAdmin = async (_req: AuthRequest, res: Response) => {
  try {
    const users = await dbStorage.getUsers();
    return res.status(200).json({ count: users.length, data: users });
  } catch (err: any) {
    console.error('Error fetching users:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

export const deleteUserAdmin = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await dbStorage.deleteUser(id);
    return res.status(200).json({ message: 'User deleted successfully.' });
  } catch (err: any) {
    console.error('Error deleting user:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

export const resetDataAdmin = async (_req: AuthRequest, res: Response) => {
  try {
    await dbStorage.resetData();
    return res.status(200).json({
      message: 'Sample data reset to original 11 messes, users, and reviews.',
    });
  } catch (err: any) {
    console.error('Error resetting sample data:', err);
    return res.status(500).json({ error: 'Internal server error while resetting data.' });
  }
};
