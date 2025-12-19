import { Router, Response } from 'express';
import { AuthRequest, authenticateJWT } from '../middleware/auth.middleware';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { SpotifyService } from '../services/spotify.service';
import { AppError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const router = Router();
const prisma = new PrismaClient();

// Generate Spotify OAuth URL
router.get('/login', (req, res) => {
  const scopes = [
    'user-read-recently-played',
    'user-top-read',
    'user-read-playback-state',
    'user-read-currently-playing',
    'user-read-email',
    'user-read-private',
  ];

  const authUrl = `https://accounts.spotify.com/authorize?` +
    `client_id=${process.env.SPOTIFY_CLIENT_ID}&` +
    `response_type=code&` +
    `redirect_uri=${encodeURIComponent(process.env.SPOTIFY_REDIRECT_URI!)}&` +
    `scope=${encodeURIComponent(scopes.join(' '))}&` +
    `state=${Math.random().toString(36).substring(7)}`;

  res.json({ authUrl });
});

// OAuth callback
router.get('/callback', async (req, res, next) => {
  try {
    const { code } = req.query;

    if (!code || typeof code !== 'string') {
      throw new AppError('Authorization code is required', 400);
    }

    // Exchange code for tokens
    const tokens = await SpotifyService.getTokens(code);
    
    // Get user profile from Spotify
    const spotifyService = new SpotifyService(tokens.access_token);
    const spotifyUser = await spotifyService.getCurrentUser();

    // Create or update user in database
    const user = await prisma.user.upsert({
      where: { spotifyUserId: spotifyUser.id },
      update: {
        displayName: spotifyUser.display_name,
        email: spotifyUser.email,
        profileImageUrl: spotifyUser.images?.[0]?.url,
        country: spotifyUser.country,
      },
      create: {
        spotifyUserId: spotifyUser.id,
        displayName: spotifyUser.display_name,
        email: spotifyUser.email,
        profileImageUrl: spotifyUser.images?.[0]?.url,
        country: spotifyUser.country,
      },
    });

    // Store Spotify tokens (should be encrypted in production)
    await prisma.spotifyToken.create({
      data: {
        userId: user.id,
        accessToken: tokens.access_token,
        refreshToken: tokens.refresh_token,
        expiresAt: new Date(Date.now() + tokens.expires_in * 1000),
        scope: tokens.scope,
      },
    });

    // Generate JWT for our application
    const jwtToken = jwt.sign(
      { id: user.id, spotifyUserId: user.spotifyUserId },
      process.env.JWT_SECRET!,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' } as jwt.SignOptions
    );

    // Redirect to frontend with token
    const redirectUrl = `${process.env.FRONTEND_URL}/auth/callback?token=${jwtToken}`;
    res.redirect(redirectUrl);
  } catch (error) {
    next(error);
  }
});

// Logout
router.post('/logout', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    // Delete all tokens for the user
    await prisma.spotifyToken.deleteMany({
      where: { userId },
    });

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
});

// Refresh token
router.post('/refresh', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const userId = req.user!.id;

    // Get latest token
    const tokenRecord = await prisma.spotifyToken.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });

    if (!tokenRecord) {
      throw new AppError('No token found', 404);
    }

    // Refresh the token
    const newTokens = await SpotifyService.refreshAccessToken(tokenRecord.refreshToken);

    // Update token in database
    await prisma.spotifyToken.update({
      where: { id: tokenRecord.id },
      data: {
        accessToken: newTokens.access_token,
        expiresAt: new Date(Date.now() + newTokens.expires_in * 1000),
      },
    });

    res.json({ message: 'Token refreshed successfully' });
  } catch (error) {
    next(error);
  }
});

// Get current authentication status
router.get('/me', authenticateJWT, async (req: AuthRequest, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: {
        id: true,
        spotifyUserId: true,
        displayName: true,
        email: true,
        profileImageUrl: true,
        country: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new AppError('User not found', 404);
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
});

export default router;
