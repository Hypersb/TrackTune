import { Router } from 'express';
import { AuthRequest, authenticateJWT } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Get user profile
router.get('/profile', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      include: {
        _count: {
          select: {
            listeningHistory: true,
            dailyStats: true,
          },
        },
      },
    });

    res.json(user);
  } catch (error) {
    next(error);
  }
});

// Get user stats
router.get('/stats', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    // Total listening time
    const totalListening = await prisma.listeningHistory.aggregate({
      where: { userId },
      _sum: { durationMs: true },
      _count: true,
    });

    // Unique tracks
    const uniqueTracks = await prisma.listeningHistory.findMany({
      where: { userId },
      distinct: ['trackId'],
      select: { trackId: true },
    });

    // Recent stats (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const recentListening = await prisma.listeningHistory.count({
      where: {
        userId,
        playedAt: { gte: sevenDaysAgo },
      },
    });

    res.json({
      totalTracks: totalListening._count,
      totalListeningTime: totalListening._sum.durationMs || 0,
      uniqueTracks: uniqueTracks.length,
      last7Days: recentListening,
    });
  } catch (error) {
    next(error);
  }
});

// Update user preferences
router.put('/preferences', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    // Add user preferences logic here
    res.json({ message: 'Preferences updated' });
  } catch (error) {
    next(error);
  }
});

export default router;
