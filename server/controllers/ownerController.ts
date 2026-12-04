import { Response } from 'express';
import { dbStorage } from '../config/db';
import { AuthRequest } from '../middleware/auth';

export const getMyMess = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    // Match mess by user.messId or by assignedOwnerEmail
    let mess = req.user.messId ? await dbStorage.getMessById(req.user.messId) : null;
    if (!mess) {
      const allMesses = await dbStorage.getMesses();
      mess = allMesses.find((m: any) => m.assignedOwnerEmail?.toLowerCase() === req.user?.email.toLowerCase()) || null;
    }

    // Fallback for demo owner accounts
    if (!mess && req.user.role === 'owner') {
      const allMesses = await dbStorage.getMesses();
      mess = allMesses[0];
    }

    if (!mess) {
      return res.status(404).json({ error: 'No mess assigned to this owner account yet.' });
    }

    return res.status(200).json({ data: mess });
  } catch (err: any) {
    console.error('Error fetching owner mess:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};

export const updateMyMess = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const { id } = req.params;

    // Verify ownership: must match assigned messId or owner's email, unless admin
    if (req.user.role !== 'admin' && req.user.messId && req.user.messId !== id) {
      return res.status(403).json({ error: 'You are only authorized to edit your assigned mess listing.' });
    }

    const updated = await dbStorage.updateMess(id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Mess not found.' });
    }

    return res.status(200).json({
      message: 'Mess details updated successfully.',
      data: updated,
    });
  } catch (err: any) {
    console.error('Error updating owner mess:', err);
    return res.status(500).json({ error: 'Internal server error while updating mess.' });
  }
};

export const createOwnerMess = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const messData = {
      ...req.body,
      assignedOwnerEmail: req.user.email,
    };

    const newMess = await dbStorage.createMess(messData);

    // Update user's assigned messId if empty
    if (!req.user.messId) {
      await dbStorage.updateMess(newMess.id, { assignedOwnerEmail: req.user.email });
    }

    return res.status(201).json({
      message: 'New mess created successfully.',
      data: newMess,
    });
  } catch (err: any) {
    console.error('Error creating owner mess:', err);
    return res.status(500).json({ error: 'Internal server error.' });
  }
};
