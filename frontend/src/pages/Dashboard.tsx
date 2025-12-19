import { Music, Clock, Disc, TrendingUp } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'
import { mockOverview, mockTopTracks, mockTopArtists, mockTimeSeries, mockRecentTracks } from '../data/mockData'

export default function Dashboard() {
  const overview = mockOverview
  const topTracks = mockTopTracks
  const topArtists = mockTopArtists
  const timeSeries = mockTimeSeries
  const recent = { data: mockRecentTracks }
  const overviewLoading = false

  const formatDuration = (ms: number) => {
    const hours = Math.floor(ms / 3600000)
    const minutes = Math.floor((ms % 3600000) / 60000)
    return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
  }

  if (overviewLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-spotify-green"></div>
      </div>
    )
  }

  const statCards = [
    {
      label: 'Tracks Played',
      value: overview?.totalTracks || 0,
      icon: Music,
      color: 'text-blue-400',
    },
    {
      label: 'Listening Time',
      value: formatDuration(overview?.totalListeningTime || 0),
      icon: Clock,
      color: 'text-green-400',
    },
    {
      label: 'Unique Tracks',
      value: overview?.uniqueTracks || 0,
      icon: Disc,
      color: 'text-purple-400',
    },
    {
      label: 'Unique Artists',
      value: overview?.uniqueArtists || 0,
      icon: TrendingUp,
      color: 'text-pink-400',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-spotify-gray mt-1">Last 7 days overview (Demo Data)</p>
        </div>
        <div className="px-4 py-2 bg-blue-500/20 border border-blue-500/50 rounded-lg">
          <span className="text-blue-300 text-sm">🎯 Demo Mode</span>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div
            key={stat.label}
            className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-spotify-gray text-sm">{stat.label}</p>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
              <stat.icon className={`h-8 w-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Listening Activity Chart */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
        <h2 className="text-xl font-semibold mb-4">Listening Activity</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={timeSeries || []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis
              dataKey="date"
              stroke="#B3B3B3"
              tickFormatter={(date) => format(new Date(date), 'MMM dd')}
            />
            <YAxis stroke="#B3B3B3" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#282828',
                border: '1px solid #404040',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="tracks_played"
              stroke="#1DB954"
              strokeWidth={2}
              dot={{ fill: '#1DB954' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Top Tracks & Artists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Tracks */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h2 className="text-xl font-semibold mb-4">Top Tracks</h2>
          <div className="space-y-3">
            {topTracks?.map((track: any, index: number) => (
              <div
                key={track.track_id}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
              >
                <span className="text-spotify-gray font-semibold w-6">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{track.track_name}</p>
                  <p className="text-sm text-spotify-gray truncate">
                    {track.artist_name}
                  </p>
                </div>
                <span className="text-spotify-green text-sm font-semibold">
                  {track.play_count} plays
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Artists */}
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h2 className="text-xl font-semibold mb-4">Top Artists</h2>
          <div className="space-y-3">
            {topArtists?.map((artist: any, index: number) => (
              <div
                key={artist.artist_id}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
              >
                <span className="text-spotify-gray font-semibold w-6">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{artist.artist_name}</p>
                  <p className="text-sm text-spotify-gray">
                    {artist.unique_tracks} unique tracks
                  </p>
                </div>
                <span className="text-spotify-green text-sm font-semibold">
                  {artist.play_count} plays
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Listening */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
        <h2 className="text-xl font-semibold mb-4">Recent Listening</h2>
        <div className="space-y-2">
          {recent?.data?.map((item: any) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{item.track?.trackName}</p>
                <p className="text-sm text-spotify-gray truncate">
                  {item.track?.artistName}
                </p>
              </div>
              <span className="text-sm text-spotify-gray">
                {format(new Date(item.playedAt), 'MMM dd, HH:mm')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
