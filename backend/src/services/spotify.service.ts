import axios, { AxiosInstance } from 'axios';
import { AppError } from '../middleware/errorHandler';
import { logger } from '../utils/logger';

const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';
const SPOTIFY_ACCOUNTS_BASE = 'https://accounts.spotify.com';

export class SpotifyService {
  private api: AxiosInstance;

  constructor(accessToken: string) {
    this.api = axios.create({
      baseURL: SPOTIFY_API_BASE,
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
  }

  // Exchange authorization code for tokens
  static async getTokens(code: string): Promise<{
    access_token: string;
    refresh_token: string;
    expires_in: number;
    scope: string;
  }> {
    try {
      const response = await axios.post(
        `${SPOTIFY_ACCOUNTS_BASE}/api/token`,
        new URLSearchParams({
          grant_type: 'authorization_code',
          code,
          redirect_uri: process.env.SPOTIFY_REDIRECT_URI!,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${Buffer.from(
              `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
            ).toString('base64')}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      logger.error('Spotify token exchange error:', error.response?.data);
      throw new AppError('Failed to exchange authorization code', 400);
    }
  }

  // Refresh access token
  static async refreshAccessToken(refreshToken: string): Promise<{
    access_token: string;
    expires_in: number;
  }> {
    try {
      const response = await axios.post(
        `${SPOTIFY_ACCOUNTS_BASE}/api/token`,
        new URLSearchParams({
          grant_type: 'refresh_token',
          refresh_token: refreshToken,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${Buffer.from(
              `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
            ).toString('base64')}`,
          },
        }
      );
      return response.data;
    } catch (error: any) {
      logger.error('Spotify token refresh error:', error.response?.data);
      throw new AppError('Failed to refresh access token', 401);
    }
  }

  // Get current user profile
  async getCurrentUser() {
    try {
      const response = await this.api.get('/me');
      return response.data;
    } catch (error: any) {
      logger.error('Spotify get user error:', error.response?.data);
      throw new AppError('Failed to fetch user profile', 500);
    }
  }

  // Get recently played tracks
  async getRecentlyPlayed(limit: number = 50, after?: number) {
    try {
      const params: any = { limit };
      if (after) params.after = after;

      const response = await this.api.get('/me/player/recently-played', { params });
      return response.data;
    } catch (error: any) {
      logger.error('Spotify recently played error:', error.response?.data);
      throw new AppError('Failed to fetch recently played tracks', 500);
    }
  }

  // Get track details
  async getTrack(trackId: string) {
    try {
      const response = await this.api.get(`/tracks/${trackId}`);
      return response.data;
    } catch (error: any) {
      logger.error('Spotify get track error:', error.response?.data);
      throw new AppError('Failed to fetch track details', 500);
    }
  }

  // Get audio features for a track
  async getAudioFeatures(trackId: string) {
    try {
      const response = await this.api.get(`/audio-features/${trackId}`);
      return response.data;
    } catch (error: any) {
      logger.error('Spotify audio features error:', error.response?.data);
      throw new AppError('Failed to fetch audio features', 500);
    }
  }

  // Get multiple audio features
  async getMultipleAudioFeatures(trackIds: string[]) {
    try {
      const response = await this.api.get('/audio-features', {
        params: { ids: trackIds.join(',') },
      });
      return response.data.audio_features;
    } catch (error: any) {
      logger.error('Spotify multiple audio features error:', error.response?.data);
      throw new AppError('Failed to fetch audio features', 500);
    }
  }

  // Get user's top tracks
  async getTopTracks(timeRange: 'short_term' | 'medium_term' | 'long_term' = 'medium_term', limit: number = 20) {
    try {
      const response = await this.api.get('/me/top/tracks', {
        params: { time_range: timeRange, limit },
      });
      return response.data;
    } catch (error: any) {
      logger.error('Spotify top tracks error:', error.response?.data);
      throw new AppError('Failed to fetch top tracks', 500);
    }
  }

  // Get user's top artists
  async getTopArtists(timeRange: 'short_term' | 'medium_term' | 'long_term' = 'medium_term', limit: number = 20) {
    try {
      const response = await this.api.get('/me/top/artists', {
        params: { time_range: timeRange, limit },
      });
      return response.data;
    } catch (error: any) {
      logger.error('Spotify top artists error:', error.response?.data);
      throw new AppError('Failed to fetch top artists', 500);
    }
  }
}
