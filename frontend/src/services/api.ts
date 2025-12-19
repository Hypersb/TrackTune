import api from '../lib/api'

export const authApi = {
  getLoginUrl: async () => {
    const response = await api.get('/auth/login')
    return response.data
  },

  getMe: async () => {
    const response = await api.get('/auth/me')
    return response.data
  },

  logout: async () => {
    const response = await api.post('/auth/logout')
    return response.data
  },
}

export const userApi = {
  getProfile: async () => {
    const response = await api.get('/user/profile')
    return response.data
  },

  getStats: async () => {
    const response = await api.get('/user/stats')
    return response.data
  },
}

export const listeningApi = {
  getRecent: async (limit = 50, page = 1) => {
    const response = await api.get('/listening/recent', {
      params: { limit, page },
    })
    return response.data
  },

  getHistory: async (params: any) => {
    const response = await api.get('/listening/history', { params })
    return response.data
  },

  syncTracks: async () => {
    const response = await api.post('/listening/sync')
    return response.data
  },
}

export const analyticsApi = {
  getOverview: async (period = '7') => {
    const response = await api.get('/analytics/overview', {
      params: { period },
    })
    return response.data
  },

  getTopTracks: async (period = '30', limit = 10) => {
    const response = await api.get('/analytics/top-tracks', {
      params: { period, limit },
    })
    return response.data
  },

  getTopArtists: async (period = '30', limit = 10) => {
    const response = await api.get('/analytics/top-artists', {
      params: { period, limit },
    })
    return response.data
  },

  getTimeSeries: async (period = '30') => {
    const response = await api.get('/analytics/time-series', {
      params: { period },
    })
    return response.data
  },

  getGenres: async (period = '30') => {
    const response = await api.get('/analytics/genres', {
      params: { period },
    })
    return response.data
  },

  getAudioFeatures: async (period = '30') => {
    const response = await api.get('/analytics/audio-features', {
      params: { period },
    })
    return response.data
  },
}

export const insightsApi = {
  getRecommendations: async () => {
    const response = await api.get('/insights/recommendations')
    return response.data
  },

  getInsights: async () => {
    const response = await api.get('/insights/list')
    return response.data
  },

  getMoodAnalysis: async (period = '7') => {
    const response = await api.get('/insights/mood-analysis', {
      params: { period },
    })
    return response.data
  },

  getListeningScore: async () => {
    const response = await api.get('/insights/listening-score')
    return response.data
  },
}
