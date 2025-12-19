import { Lightbulb, TrendingUp, Heart, Music } from 'lucide-react'
import { mockListeningScore } from '../data/mockData'

export default function Insights() {
  const listeningScore = mockListeningScore
  const insights = []

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-400'
    if (score >= 50) return 'text-yellow-400'
    return 'text-red-400'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Insights</h1>
        <p className="text-spotify-gray mt-1">
          Personalized insights about your music taste
        </p>
      </div>

      {/* Listening Score */}
      <div className="bg-gradient-to-r from-spotify-green/20 to-blue-500/20 backdrop-blur-lg rounded-xl p-8 border border-white/10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Your Listening Score</h2>
            <p className="text-spotify-gray">
              Based on diversity and engagement with music
            </p>
          </div>
          <div className="text-center">
            <div
              className={`text-6xl font-bold ${getScoreColor(
                listeningScore?.score || 0
              )}`}
            >
              {listeningScore?.score || 0}
            </div>
            <p className="text-sm text-spotify-gray mt-2">out of 100</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-spotify-gray text-sm">Total Listens</p>
            <p className="text-2xl font-bold mt-1">
              {listeningScore?.totalListens || 0}
            </p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-spotify-gray text-sm">Unique Tracks</p>
            <p className="text-2xl font-bold mt-1">
              {listeningScore?.uniqueTracks || 0}
            </p>
          </div>
          <div className="bg-white/5 rounded-lg p-4">
            <p className="text-spotify-gray text-sm">Diversity Ratio</p>
            <p className="text-2xl font-bold mt-1">
              {((listeningScore?.diversityRatio || 0) * 100).toFixed(1)}%
            </p>
          </div>
        </div>
      </div>

      {/* Generated Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="h-6 w-6 text-green-400" />
            <h3 className="text-lg font-semibold">Listening Trends</h3>
          </div>
          <p className="text-spotify-gray">
            Your listening activity has been consistent over the past weeks. You
            tend to listen more on weekends.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-4">
            <Heart className="h-6 w-6 text-pink-400" />
            <h3 className="text-lg font-semibold">Music Mood</h3>
          </div>
          <p className="text-spotify-gray">
            Your recent listening shows a preference for energetic and upbeat
            tracks. Keep the vibes high!
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-4">
            <Music className="h-6 w-6 text-blue-400" />
            <h3 className="text-lg font-semibold">Discovery Rate</h3>
          </div>
          <p className="text-spotify-gray">
            You're exploring new music regularly! Your diversity score indicates a
            healthy mix of familiar and new tracks.
          </p>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <div className="flex items-center space-x-3 mb-4">
            <Lightbulb className="h-6 w-6 text-yellow-400" />
            <h3 className="text-lg font-semibold">Recommendation</h3>
          </div>
          <p className="text-spotify-gray">
            Based on your patterns, try exploring similar artists to your top 5.
            You might discover new favorites!
          </p>
        </div>
      </div>

      {/* Stored Insights */}
      {insights && insights.length > 0 && (
        <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
          <h2 className="text-xl font-semibold mb-4">Past Insights</h2>
          <div className="space-y-4">
            {insights.map((insight: any) => (
              <div
                key={insight.id}
                className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
              >
                <h4 className="font-medium mb-1">{insight.title}</h4>
                <p className="text-sm text-spotify-gray">{insight.description}</p>
                <p className="text-xs text-spotify-gray mt-2">
                  {new Date(insight.generatedAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
