import { User, Mail, Globe, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { mockUser } from '../data/mockData'

export default function Profile() {
  const profile = {
    ...mockUser,
    createdAt: new Date().toISOString()
  }
  
  const stats = {
    totalTracks: 150,
    totalListeningTime: 25200000,
    uniqueTracks: 85,
    last7Days: 42
  }

  const formatDuration = (ms: number) => {
    const hours = Math.floor(ms / 3600000)
    return `${hours} hours`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Profile</h1>
        <p className="text-spotify-gray mt-1">Your account information</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/10">
        <div className="flex items-center space-x-6">
          {profile?.profileImageUrl ? (
            <img
              src={profile.profileImageUrl}
              alt={profile.displayName}
              className="h-24 w-24 rounded-full"
            />
          ) : (
            <div className="h-24 w-24 rounded-full bg-spotify-green flex items-center justify-center">
              <User className="h-12 w-12" />
            </div>
          )}
          <div className="flex-1">
            <h2 className="text-2xl font-bold">{profile?.displayName}</h2>
            <p className="text-spotify-gray mt-1">Spotify User ID: {profile?.spotifyUserId}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg">
            <Mail className="h-5 w-5 text-spotify-gray" />
            <div>
              <p className="text-sm text-spotify-gray">Email</p>
              <p className="font-medium">{profile?.email || 'Not provided'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg">
            <Globe className="h-5 w-5 text-spotify-gray" />
            <div>
              <p className="text-sm text-spotify-gray">Country</p>
              <p className="font-medium">{profile?.country || 'Not specified'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg">
            <Calendar className="h-5 w-5 text-spotify-gray" />
            <div>
              <p className="text-sm text-spotify-gray">Member Since</p>
              <p className="font-medium">
                {profile?.createdAt
                  ? format(new Date(profile.createdAt), 'MMM dd, yyyy')
                  : 'Unknown'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-4 bg-white/5 rounded-lg">
            <User className="h-5 w-5 text-spotify-gray" />
            <div>
              <p className="text-sm text-spotify-gray">Display Name</p>
              <p className="font-medium">{profile?.displayName}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
        <h3 className="text-xl font-semibold mb-4">Listening Statistics</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <p className="text-3xl font-bold text-spotify-green">
              {stats?.totalTracks || 0}
            </p>
            <p className="text-sm text-spotify-gray mt-1">Total Tracks</p>
          </div>

          <div className="text-center p-4 bg-white/5 rounded-lg">
            <p className="text-3xl font-bold text-blue-400">
              {formatDuration(stats?.totalListeningTime || 0)}
            </p>
            <p className="text-sm text-spotify-gray mt-1">Listening Time</p>
          </div>

          <div className="text-center p-4 bg-white/5 rounded-lg">
            <p className="text-3xl font-bold text-purple-400">
              {stats?.uniqueTracks || 0}
            </p>
            <p className="text-sm text-spotify-gray mt-1">Unique Tracks</p>
          </div>

          <div className="text-center p-4 bg-white/5 rounded-lg">
            <p className="text-3xl font-bold text-pink-400">
              {stats?.last7Days || 0}
            </p>
            <p className="text-sm text-spotify-gray mt-1">Last 7 Days</p>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
        <h3 className="text-xl font-semibold mb-4">Data Management</h3>
        <p className="text-spotify-gray mb-4">
          Manage your TrackTune data and privacy settings
        </p>
        <div className="space-y-3">
          <button className="w-full md:w-auto px-6 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
            Export My Data
          </button>
          <button className="w-full md:w-auto px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-colors ml-0 md:ml-3">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  )
}
