import { useState } from 'react'
import { ResponsiveContainer, Tooltip, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import { mockOverview, mockAudioFeatures } from '../data/mockData'

export default function Analytics() {
  const [period, setPeriod] = useState('30')
  const overview = mockOverview
  const audioFeatures = mockAudioFeatures

  const periods = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 90 days' },
  ]

  const radarData = audioFeatures
    ? [
        { subject: 'Danceability', A: (audioFeatures.avg_danceability || 0) * 100 },
        { subject: 'Energy', A: (audioFeatures.avg_energy || 0) * 100 },
        { subject: 'Valence', A: (audioFeatures.avg_valence || 0) * 100 },
        { subject: 'Acousticness', A: (audioFeatures.avg_acousticness || 0) * 100 },
        { subject: 'Instrumentalness', A: (audioFeatures.avg_instrumentalness || 0) * 100 },
      ]
    : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Analytics</h1>
          <p className="text-spotify-gray mt-1">Deep dive into your listening patterns</p>
        </div>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-spotify-green"
        >
          {periods.map((p) => (
            <option key={p.value} value={p.value} className="bg-spotify-darkgray">
              {p.label}
            </option>
          ))}
        </select>
      </div>

      {/* Audio Features Radar */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
        <h2 className="text-xl font-semibold mb-4">Audio Features Analysis</h2>
        <p className="text-spotify-gray text-sm mb-6">
          Average characteristics of your listened tracks
        </p>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#404040" />
            <PolarAngleAxis dataKey="subject" stroke="#B3B3B3" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#B3B3B3" />
            <Radar
              name="Audio Features"
              dataKey="A"
              stroke="#1DB954"
              fill="#1DB954"
              fillOpacity={0.6}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#282828',
                border: '1px solid #404040',
                borderRadius: '8px',
              }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold mb-2">Total Tracks</h3>
          <p className="text-3xl font-bold text-spotify-green">
            {overview?.totalTracks || 0}
          </p>
          <p className="text-spotify-gray text-sm mt-2">
            Tracks played in this period
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold mb-2">Unique Tracks</h3>
          <p className="text-3xl font-bold text-blue-400">
            {overview?.uniqueTracks || 0}
          </p>
          <p className="text-spotify-gray text-sm mt-2">
            Different songs discovered
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold mb-2">Unique Artists</h3>
          <p className="text-3xl font-bold text-purple-400">
            {overview?.uniqueArtists || 0}
          </p>
          <p className="text-spotify-gray text-sm mt-2">
            Different artists explored
          </p>
        </div>
      </div>

      {/* Audio Features Details */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
        <h2 className="text-xl font-semibold mb-4">Listening Characteristics</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {audioFeatures && (
            <>
              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-spotify-gray text-sm">Danceability</p>
                <div className="flex items-center mt-2">
                  <div className="flex-1 bg-white/10 rounded-full h-2 mr-3">
                    <div
                      className="bg-spotify-green h-2 rounded-full"
                      style={{ width: `${(audioFeatures.avg_danceability || 0) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold">
                    {((audioFeatures.avg_danceability || 0) * 100).toFixed(0)}%
                  </span>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-spotify-gray text-sm">Energy</p>
                <div className="flex items-center mt-2">
                  <div className="flex-1 bg-white/10 rounded-full h-2 mr-3">
                    <div
                      className="bg-spotify-green h-2 rounded-full"
                      style={{ width: `${(audioFeatures.avg_energy || 0) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold">
                    {((audioFeatures.avg_energy || 0) * 100).toFixed(0)}%
                  </span>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-spotify-gray text-sm">Valence (Mood)</p>
                <div className="flex items-center mt-2">
                  <div className="flex-1 bg-white/10 rounded-full h-2 mr-3">
                    <div
                      className="bg-spotify-green h-2 rounded-full"
                      style={{ width: `${(audioFeatures.avg_valence || 0) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold">
                    {((audioFeatures.avg_valence || 0) * 100).toFixed(0)}%
                  </span>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-spotify-gray text-sm">Acousticness</p>
                <div className="flex items-center mt-2">
                  <div className="flex-1 bg-white/10 rounded-full h-2 mr-3">
                    <div
                      className="bg-spotify-green h-2 rounded-full"
                      style={{ width: `${(audioFeatures.avg_acousticness || 0) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold">
                    {((audioFeatures.avg_acousticness || 0) * 100).toFixed(0)}%
                  </span>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-spotify-gray text-sm">Instrumentalness</p>
                <div className="flex items-center mt-2">
                  <div className="flex-1 bg-white/10 rounded-full h-2 mr-3">
                    <div
                      className="bg-spotify-green h-2 rounded-full"
                      style={{ width: `${(audioFeatures.avg_instrumentalness || 0) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold">
                    {((audioFeatures.avg_instrumentalness || 0) * 100).toFixed(0)}%
                  </span>
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-lg">
                <p className="text-spotify-gray text-sm">Average Tempo</p>
                <p className="text-2xl font-bold mt-2">
                  {(audioFeatures.avg_tempo || 0).toFixed(0)} BPM
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
