import { Router } from 'express';
import { AuthRequest, authenticateJWT } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Get dashboard overview
router.get('/overview', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { period = '7' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // Total listening in period
    const listeningStats = await prisma.listeningHistory.aggregate({
      where: {
        userId,
        playedAt: { gte: startDate },
      },
      _sum: { durationMs: true },
      _count: true,
    });

    // Unique tracks and artists
    const uniqueTracks = await prisma.listeningHistory.findMany({
      where: {
        userId,
        playedAt: { gte: startDate },
      },
      distinct: ['trackId'],
      select: { trackId: true },
    });

    const uniqueArtists = await prisma.$queryRaw`
      SELECT COUNT(DISTINCT t.artist_id) as count
      FROM listening_history lh
      JOIN tracks t ON lh.track_id = t.track_id
      WHERE lh.user_id = ${userId}
        AND lh.played_at >= ${startDate}
    ` as any[];

    res.json({
      period: `${days} days`,
      totalTracks: listeningStats._count,
      totalListeningTime: listeningStats._sum.durationMs || 0,
      uniqueTracks: uniqueTracks.length,
      uniqueArtists: uniqueArtists[0]?.count || 0,
    });
  } catch (error) {
    next(error);
  }
});

// Get top tracks
router.get('/top-tracks', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { period = '30', limit = '10' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const topTracks = await prisma.$queryRaw`
      SELECT 
        t.track_id,
        t.track_name,
        t.artist_name,
        t.album_name,
        COUNT(lh.id) as play_count,
        SUM(lh.duration_ms) as total_duration
      FROM listening_history lh
      JOIN tracks t ON lh.track_id = t.track_id
      WHERE lh.user_id = ${userId}
        AND lh.played_at >= ${startDate}
      GROUP BY t.track_id, t.track_name, t.artist_name, t.album_name
      ORDER BY play_count DESC
      LIMIT ${parseInt(limit as string)}
    `;

    res.json(topTracks);
  } catch (error) {
    next(error);
  }
});

// Get top artists
router.get('/top-artists', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { period = '30', limit = '10' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const topArtists = await prisma.$queryRaw`
      SELECT 
        t.artist_id,
        t.artist_name,
        COUNT(lh.id) as play_count,
        COUNT(DISTINCT t.track_id) as unique_tracks
      FROM listening_history lh
      JOIN tracks t ON lh.track_id = t.track_id
      WHERE lh.user_id = ${userId}
        AND lh.played_at >= ${startDate}
        AND t.artist_name IS NOT NULL
      GROUP BY t.artist_id, t.artist_name
      ORDER BY play_count DESC
      LIMIT ${parseInt(limit as string)}
    `;

    res.json(topArtists);
  } catch (error) {
    next(error);
  }
});

// Get time-series data (listening by day)
router.get('/time-series', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { period = '30' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const timeSeries = await prisma.$queryRaw`
      SELECT 
        DATE(played_at) as date,
        COUNT(*) as tracks_played,
        COUNT(DISTINCT track_id) as unique_tracks,
        SUM(duration_ms) as total_duration
      FROM listening_history
      WHERE user_id = ${userId}
        AND played_at >= ${startDate}
      GROUP BY DATE(played_at)
      ORDER BY date ASC
    `;

    res.json(timeSeries);
  } catch (error) {
    next(error);
  }
});

// Get genre distribution
router.get('/genres', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { period = '30' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    // This is simplified - in production, you'd need to properly handle genre data
    const genreData = await prisma.$queryRaw`
      SELECT 
        t.genres,
        COUNT(*) as play_count
      FROM listening_history lh
      JOIN tracks t ON lh.track_id = t.track_id
      WHERE lh.user_id = ${userId}
        AND lh.played_at >= ${startDate}
        AND t.genres IS NOT NULL
      GROUP BY t.genres
      ORDER BY play_count DESC
      LIMIT 10
    `;

    res.json(genreData);
  } catch (error) {
    next(error);
  }
});

// Get audio features analysis
router.get('/audio-features', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { period = '30' } = req.query;
    const days = parseInt(period as string);
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const audioFeatures = await prisma.$queryRaw`
      SELECT 
        AVG(t.danceability) as avg_danceability,
        AVG(t.energy) as avg_energy,
        AVG(t.valence) as avg_valence,
        AVG(t.acousticness) as avg_acousticness,
        AVG(t.instrumentalness) as avg_instrumentalness,
        AVG(t.speechiness) as avg_speechiness,
        AVG(t.tempo) as avg_tempo
      FROM listening_history lh
      JOIN tracks t ON lh.track_id = t.track_id
      WHERE lh.user_id = ${userId}
        AND lh.played_at >= ${startDate}
        AND t.danceability IS NOT NULL
    ` as any[];

    res.json(audioFeatures[0] || {});
  } catch (error) {
    next(error);
  }
});

export default router;
