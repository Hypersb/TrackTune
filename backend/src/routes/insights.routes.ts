import { Router } from 'express';
import { AuthRequest, authenticateJWT } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Get recommendations (placeholder for ML integration)
router.get('/recommendations', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    const recommendations = await prisma.recommendation.findMany({
      where: { userId },
      orderBy: { generatedAt: 'desc' },
      take: 20,
    });

    res.json(recommendations);
  } catch (error) {
    next(error);
  }
});

// Get user insights
router.get('/list', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    const insights = await prisma.insight.findMany({
      where: { userId },
      orderBy: { generatedAt: 'desc' },
      take: 10,
    });

    res.json(insights);
  } catch (error) {
    next(error);
  }
});

// Get mood analysis
router.get('/mood-analysis', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { period = '7' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const moodData = await prisma.$queryRaw`
      SELECT 
        DATE(lh.played_at) as date,
        AVG(t.valence) as avg_valence,
        AVG(t.energy) as avg_energy,
        AVG(t.danceability) as avg_danceability
      FROM listening_history lh
      JOIN tracks t ON lh.track_id = t.track_id
      WHERE lh.user_id = ${userId}
        AND lh.played_at >= ${startDate}
        AND t.valence IS NOT NULL
      GROUP BY DATE(lh.played_at)
      ORDER BY date ASC
    `;

    res.json(moodData);
  } catch (error) {
    next(error);
  }
});

// Generate listening score
router.get('/listening-score', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    // Simple listening score calculation
    const stats = await prisma.listeningHistory.aggregate({
      where: { userId },
      _count: true,
    });

    const uniqueTracks = await prisma.listeningHistory.findMany({
      where: { userId },
      distinct: ['trackId'],
    });

    const diversityRatio = uniqueTracks.length / (stats._count || 1);
    const listeningScore = Math.min(100, Math.round(diversityRatio * 100));

    res.json({
      score: listeningScore,
      totalListens: stats._count,
      uniqueTracks: uniqueTracks.length,
      diversityRatio,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
