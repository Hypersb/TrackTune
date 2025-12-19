// Mock data for demo
export const mockUser = {
  id: 'demo-user',
  displayName: 'Demo User',
  email: 'demo@tracktune.com',
  profileImageUrl: 'https://i.pravatar.cc/150?img=33',
  country: 'US'
}

export const mockTopTracks = [
  { track_id: '1', track_name: 'Blinding Lights', artist_name: 'The Weeknd', play_count: 45 },
  { track_id: '2', track_name: 'Shape of You', artist_name: 'Ed Sheeran', play_count: 38 },
  { track_id: '3', track_name: 'Dance Monkey', artist_name: 'Tones and I', play_count: 32 },
  { track_id: '4', track_name: 'Levitating', artist_name: 'Dua Lipa', play_count: 28 },
  { track_id: '5', track_name: 'Watermelon Sugar', artist_name: 'Harry Styles', play_count: 25 },
]

export const mockTopArtists = [
  { artist_id: '1', artist_name: 'The Weeknd', play_count: 52, unique_tracks: 8 },
  { artist_id: '2', artist_name: 'Ed Sheeran', play_count: 45, unique_tracks: 7 },
  { artist_id: '3', artist_name: 'Dua Lipa', play_count: 38, unique_tracks: 6 },
  { artist_id: '4', artist_name: 'Harry Styles', play_count: 32, unique_tracks: 5 },
  { artist_id: '5', artist_name: 'Billie Eilish', play_count: 28, unique_tracks: 5 },
]

export const mockTimeSeries = [
  { date: '2024-12-11', tracks_played: 15, unique_tracks: 12 },
  { date: '2024-12-12', tracks_played: 22, unique_tracks: 18 },
  { date: '2024-12-13', tracks_played: 18, unique_tracks: 15 },
  { date: '2024-12-14', tracks_played: 25, unique_tracks: 20 },
  { date: '2024-12-15', tracks_played: 20, unique_tracks: 16 },
  { date: '2024-12-16', tracks_played: 28, unique_tracks: 22 },
  { date: '2024-12-17', tracks_played: 24, unique_tracks: 19 },
]

export const mockRecentTracks = [
  { 
    id: '1', 
    playedAt: '2024-12-17T14:30:00Z',
    track: { trackName: 'Blinding Lights', artistName: 'The Weeknd', durationMs: 200000 }
  },
  { 
    id: '2', 
    playedAt: '2024-12-17T14:00:00Z',
    track: { trackName: 'Levitating', artistName: 'Dua Lipa', durationMs: 203000 }
  },
  { 
    id: '3', 
    playedAt: '2024-12-17T13:30:00Z',
    track: { trackName: 'Shape of You', artistName: 'Ed Sheeran', durationMs: 233000 }
  },
  { 
    id: '4', 
    playedAt: '2024-12-17T13:00:00Z',
    track: { trackName: 'Watermelon Sugar', artistName: 'Harry Styles', durationMs: 174000 }
  },
  { 
    id: '5', 
    playedAt: '2024-12-17T12:30:00Z',
    track: { trackName: 'bad guy', artistName: 'Billie Eilish', durationMs: 194000 }
  },
]

export const mockOverview = {
  period: '7 days',
  totalTracks: 150,
  totalListeningTime: 25200000, // 7 hours in ms
  uniqueTracks: 85,
  uniqueArtists: 32
}

export const mockAudioFeatures = {
  avg_danceability: 0.72,
  avg_energy: 0.68,
  avg_valence: 0.65,
  avg_acousticness: 0.25,
  avg_instrumentalness: 0.05,
  avg_speechiness: 0.08,
  avg_tempo: 122
}

export const mockHistory = Array.from({ length: 50 }, (_, i) => ({
  id: `${i + 1}`,
  playedAt: new Date(Date.now() - i * 3600000).toISOString(),
  track: {
    trackName: mockTopTracks[i % 5].track_name,
    artistName: mockTopTracks[i % 5].artist_name,
    albumName: 'Demo Album',
    durationMs: 200000 + (i * 1000)
  }
}))

export const mockListeningScore = {
  score: 78,
  totalListens: 150,
  uniqueTracks: 85,
  diversityRatio: 0.567
}
