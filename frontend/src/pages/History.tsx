import { useState } from 'react'
import { format } from 'date-fns'
import { Search } from 'lucide-react'
import { mockHistory } from '../data/mockData'

export default function History() {
  const [page, setPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  
  const data = {
    data: mockHistory,
    pagination: { total: mockHistory.length, page: 1, limit: 50, pages: 1 }
  }
  const isLoading = false

  const formatDuration = (ms: number) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Listening History</h1>
        <p className="text-spotify-gray mt-1">Complete record of your played tracks</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-spotify-gray" />
        <input
          type="text"
          placeholder="Search tracks or artists..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-spotify-gray focus:outline-none focus:ring-2 focus:ring-spotify-green"
        />
      </div>

      {/* History Table */}
      <div className="bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-spotify-gray uppercase">
                  Track
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-spotify-gray uppercase">
                  Artist
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-spotify-gray uppercase">
                  Album
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-spotify-gray uppercase">
                  Duration
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-spotify-gray uppercase">
                  Played At
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-spotify-green"></div>
                    </div>
                  </td>
                </tr>
              ) : data?.data?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-spotify-gray">
                    No listening history found. Try syncing your Spotify data.
                  </td>
                </tr>
              ) : (
                data?.data?.map((item: any) => (
                  <tr key={item.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium">{item.track?.trackName}</p>
                    </td>
                    <td className="px-6 py-4 text-spotify-gray">
                      {item.track?.artistName}
                    </td>
                    <td className="px-6 py-4 text-spotify-gray">
                      {item.track?.albumName}
                    </td>
                    <td className="px-6 py-4 text-spotify-gray">
                      {formatDuration(item.track?.durationMs || 0)}
                    </td>
                    <td className="px-6 py-4 text-spotify-gray">
                      {format(new Date(item.playedAt), 'MMM dd, yyyy HH:mm')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data && data.pagination && (
          <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-t border-white/10">
            <p className="text-sm text-spotify-gray">
              Showing {((page - 1) * data.pagination.limit) + 1} to{' '}
              {Math.min(page * data.pagination.limit, data.pagination.total)} of{' '}
              {data.pagination.total} tracks
            </p>
            <div className="flex space-x-2">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-4 py-2 bg-white/5 rounded-lg hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page >= data.pagination.pages}
                className="px-4 py-2 bg-white/5 rounded-lg hover:bg-white/10 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
