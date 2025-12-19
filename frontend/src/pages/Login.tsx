import { Music } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { mockUser } from '../data/mockData'

export default function Login() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()

  const handleDemoLogin = () => {
    setAuth('demo-token', mockUser as any)
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-spotify-black via-spotify-darkgray to-gray-900">
      <div className="max-w-md w-full space-y-8 p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <Music className="h-16 w-16 text-spotify-green" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">TrackTune</h1>
          <p className="text-spotify-gray text-lg">
            Spotify Listening Analytics Platform
          </p>
          <div className="mt-4 px-4 py-3 bg-blue-500/20 border border-blue-500/50 rounded-lg">
            <p className="text-sm text-blue-300">
              🎯 <strong>DEMO MODE</strong> - Using mock data
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="text-center text-sm text-spotify-gray">
            <p className="mb-4">Discover insights about your music taste</p>
            <ul className="space-y-2 text-left max-w-xs mx-auto">
              <li className="flex items-center">
                <span className="text-spotify-green mr-2">✓</span>
                Real-time listening analytics
              </li>
              <li className="flex items-center">
                <span className="text-spotify-green mr-2">✓</span>
                Personalized recommendations
              </li>
              <li className="flex items-center">
                <span className="text-spotify-green mr-2">✓</span>
                Interactive visualizations
              </li>
              <li className="flex items-center">
                <span className="text-spotify-green mr-2">✓</span>
                Mood and pattern analysis
              </li>
            </ul>
          </div>

          <button
            onClick={handleDemoLogin}
            className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-spotify-green hover:bg-green-600 transition-all duration-200 transform hover:scale-105"
          >
            <Music className="mr-2 h-5 w-5" />
            View Demo
          </button>

          <p className="text-xs text-center text-spotify-gray">
            This is a demonstration with sample data. No Spotify account needed.
          </p>
        </div>
      </div>
    </div>
  )
}
