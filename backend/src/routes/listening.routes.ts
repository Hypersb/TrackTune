import { Router } from 'express';
import { AuthRequest, authenticateJWT } from '../middleware/auth.middleware';
import { PrismaClient } from '@prisma/client';
import { SpotifyService } from '../services/spotify.service';
import { AppError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const router = Router();
const prisma = new PrismaClient();

// Get recent listening history
router.get('/recent', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const limit = parseInt(req.query.limit as string) || 50;
    const page = parseInt(req.query.page as string) || 1;
    const skip = (page - 1) * limit;

    const history = await prisma.listeningHistory.findMany({
      where: { userId },
      include: {
        track: {
          select: {
            trackName: true,
            artistName: true,
            albumName: true,
            durationMs: true,
            popularity: true,
          },
        },
      },
      orderBy: { playedAt: 'desc' },
      take: limit,
      skip,
    });

    const total = await prisma.listeningHistory.count({ where: { userId } });

    res.json({
      data: history,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Get listening history with filters
router.get('/history', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;
    const { startDate, endDate, trackId, limit = '50', page = '1' } = req.query;

    const where: any = { userId };

    if (startDate || endDate) {
      where.playedAt = {};
      if (startDate) where.playedAt.gte = new Date(startDate as string);
      if (endDate) where.playedAt.lte = new Date(endDate as string);
    }

    if (trackId) {
      where.trackId = trackId;
    }

    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const [history, total] = await Promise.all([
      prisma.listeningHistory.findMany({
        where,
        include: {
          track: true,
        },
        orderBy: { playedAt: 'desc' },
        take: parseInt(limit as string),
        skip,
      }),
      prisma.listeningHistory.count({ where }),
    ]);

    res.json({
      data: history,
      pagination: {
        total,
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        pages: Math.ceil(total / parseInt(limit as string)),
      },
    });
  } catch (error) {
    next(error);
  }
});

// Sync recent tracks from Spotify
router.post('/sync', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    // Get user's access token
    const tokenRecord = await prisma.spotifyToken.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    if (!tokenRecord) {
      throw new AppError('No Spotify token found', 404);
    }

    // Check if token is expired and refresh if needed
    if (new Date() > tokenRecord.expiresAt) {
      const newTokens = await SpotifyService.refreshAccessToken(tokenRecord.refreshToken);
      await prisma.spotifyToken.update({
        where: { id: tokenRecord.id },
        data: {
          accessToken: newTokens.access_token,
          expiresAt: new Date(Date.now() + newTokens.expires_in * 1000),
        },
      });
      tokenRecord.accessToken = newTokens.access_token;
    }

    // Fetch recently played tracks
    const spotifyService = new SpotifyService(tokenRecord.accessToken);
    const recentlyPlayed = await spotifyService.getRecentlyPlayed(50);

    let newTracksCount = 0;

    // Process each track
    for (const item of recentlyPlayed.items) {
      const track = item.track;
      const playedAt = new Date(item.played_at);

      // Check if this listening event already exists
      const exists = await prisma.listeningHistory.findFirst({
        where: {
          userId,
          trackId: track.id,
          playedAt: {
            gte: new Date(playedAt.getTime() - 30000), // 30 seconds before
            lte: new Date(playedAt.getTime() + 30000), // 30 seconds after
          },
        },
      });

      if (!exists) {
        // Store track metadata if not exists
        await prisma.track.upsert({
          where: { id: track.id },
          update: {
            trackName: track.name,
            artistName: track.artists[0]?.name,
            albumName: track.album.name,
            durationMs: track.duration_ms,
            popularity: track.popularity,
            previewUrl: track.preview_url,
          },
          create: {
            id: track.id,
            trackName: track.name,
            artistId: track.artists[0]?.id,
            artistName: track.artists[0]?.name,
            albumId: track.album.id,
            albumName: track.album.name,
            durationMs: track.duration_ms,
            popularity: track.popularity,
            previewUrl: track.preview_url,
          },
        });

        // Store listening history
        await prisma.listeningHistory.create({
          data: {
            userId,
            trackId: track.id,
            playedAt,
            durationMs: track.duration_ms,
            contextType: item.context?.type,
            contextUri: item.context?.uri,
          },
        });

        newTracksCount++;
      }
    }

    logger.info(`Synced ${newTracksCount} new tracks for user ${userId}`);

    res.json({
      message: 'Sync completed',
      newTracks: newTracksCount,
      totalFetched: recentlyPlayed.items.length,
    });
  } catch (error) {
    next(error);
  }
});

// Get currently playing track
router.get('/now-playing', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    const tokenRecord = await prisma.spotifyToken.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    if (!tokenRecord) {
      throw new AppError('No Spotify token found', 404);
    }

    const spotifyService = new SpotifyService(tokenRecord.accessToken);
    
    // Note: This requires additional Spotify API endpoint implementation
    res.json({ message: 'Currently playing endpoint - to be implemented' });
  } catch (error) {
    next(error);
  }
});

export default router;
