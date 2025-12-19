# TrackTune - Spotify Listening Analytics Platform

<div align="center">

![TrackTune](https://img.shields.io/badge/TrackTune-Spotify%20Analytics-1DB954?style=for-the-badge&logo=spotify&logoColor=white)

**Turn your listening data into insights**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat&logo=prisma&logoColor=white)](https://www.prisma.io/)

</div>

---

## 🎵 Overview

TrackTune is a comprehensive full-stack analytics platform that connects to your Spotify account and provides deep insights into your listening habits, musical preferences, and behavioral patterns. Built with modern web technologies, it transforms raw listening data into actionable insights through visualizations, personalized recommendations, and predictive analytics.

### ✨ Key Features

- 🎧 **Real-time Listening Analytics** - Track your music consumption patterns
- 📊 **Interactive Visualizations** - Beautiful charts and graphs powered by Recharts
- 🎯 **Personalized Insights** - ML-driven recommendations and pattern detection
- 📈 **Time-Series Analysis** - Discover trends in your listening behavior
- 🎨 **Audio Features Analysis** - Deep dive into track characteristics
- 🔒 **Secure Authentication** - OAuth 2.0 integration with Spotify
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile

## 🏗️ Architecture

```
┌─────────────┐
│   React     │ Frontend (Vite + TypeScript + Tailwind)
│  Frontend   │
└──────┬──────┘
       │ HTTPS/REST
┌──────▼──────┐
│   Express   │ Backend API (Node.js + TypeScript)
│   Backend   │
└──────┬──────┘
       │
   ┌───┴────┬────────────┐
   │        │            │
┌──▼───┐ ┌─▼──────┐ ┌──▼─────┐
│ PostgreSQL│ │  Redis  │ │ Spotify │
│ Database  │ │  Cache  │ │   API   │
└──────────┘ └────────┘ └────────┘
```

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Data Fetching:** TanStack Query (React Query)
- **Charts:** Recharts
- **Routing:** React Router v6
- **Date Handling:** date-fns
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js 20 LTS
- **Framework:** Express.js with TypeScript
- **ORM:** Prisma
- **Authentication:** JWT + Spotify OAuth 2.0
- **Validation:** Zod
- **Job Queue:** Bull (Redis-based)
- **Logging:** Winston
- **API Client:** Axios

### Database & Infrastructure
- **Primary Database:** PostgreSQL 15
- **Caching:** Redis 7
- **Containerization:** Docker & Docker Compose
- **External API:** Spotify Web API

## 📋 Prerequisites

- Node.js 20 or higher
- PostgreSQL 15 or higher (or use Docker)
- Redis 7 or higher (or use Docker)
- Spotify Developer Account
- npm or yarn

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/tracktune.git
cd tracktune
```

### 2. Get Spotify API Credentials

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new application
3. Note your **Client ID** and **Client Secret**
4. Add `http://localhost:5000/api/auth/callback` to Redirect URIs

### 3. Environment Configuration

#### Backend (.env)

```bash
cd backend
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
NODE_ENV=development
PORT=5000

DATABASE_URL="postgresql://postgres:password@localhost:5432/tracktune"
REDIS_URL="redis://localhost:6379"

SPOTIFY_CLIENT_ID=your_spotify_client_id_here
SPOTIFY_CLIENT_SECRET=your_spotify_client_secret_here
SPOTIFY_REDIRECT_URI=http://localhost:5000/api/auth/callback

JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRES_IN=7d

FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env)

```bash
cd frontend
echo "VITE_API_URL=http://localhost:5000/api" > .env
```

### 4. Installation & Setup

#### Option A: Using Docker (Recommended)

```bash
# From the project root
docker-compose up -d

# Run database migrations
docker exec -it tracktune-backend npx prisma migrate dev
```

#### Option B: Manual Setup

**Backend:**
```bash
cd backend

# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev

# Start the server
npm run dev
```

**Frontend:**
```bash
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

### 5. Access the Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Prisma Studio:** `npx prisma studio` (from backend directory)

## 📊 Database Schema

The application uses PostgreSQL with the following main tables:

- **users** - User profiles from Spotify
- **spotify_tokens** - Encrypted OAuth tokens
- **listening_history** - Complete listening records
- **tracks** - Track metadata and audio features
- **artists** - Artist information
- **user_daily_stats** - Pre-aggregated daily statistics
- **recommendations** - ML-generated recommendations
- **insights** - Generated user insights

## 🔑 API Endpoints

### Authentication
- `GET /api/auth/login` - Initiate Spotify OAuth
- `GET /api/auth/callback` - OAuth callback handler
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Listening Data
- `GET /api/listening/recent` - Recent tracks
- `GET /api/listening/history` - Full listening history
- `POST /api/listening/sync` - Sync from Spotify

### Analytics
- `GET /api/analytics/overview` - Dashboard overview
- `GET /api/analytics/top-tracks` - Top played tracks
- `GET /api/analytics/top-artists` - Top artists
- `GET /api/analytics/time-series` - Listening over time
- `GET /api/analytics/audio-features` - Audio analysis

### Insights
- `GET /api/insights/recommendations` - ML recommendations
- `GET /api/insights/listening-score` - User score
- `GET /api/insights/mood-analysis` - Mood patterns

## 📈 Features Roadmap

### MVP (Current)
- ✅ Spotify OAuth authentication
- ✅ Data sync from Spotify API
- ✅ Dashboard with key metrics
- ✅ Top tracks and artists
- ✅ Listening history
- ✅ Audio features analysis
- ✅ Time-series visualizations

### Future Enhancements
- 🔄 Background job scheduling with cron
- 🤖 ML recommendation engine (Python microservice)
- 📱 Mobile-responsive PWA
- 🌐 Real-time updates via WebSocket
- 👥 Social features (compare with friends)
- 📧 Email insights and notifications
- 🎨 Advanced visualizations (heatmaps, network graphs)
- 📥 Data export (CSV, JSON)

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📦 Deployment

### Using Docker

```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Deployment

1. **Build Frontend:**
```bash
cd frontend
npm run build
```

2. **Build Backend:**
```bash
cd backend
npm run build
npm start
```

3. **Configure Environment Variables** on your hosting platform
4. **Run Database Migrations**
5. **Set up Reverse Proxy** (Nginx/Caddy)

### Recommended Platforms
- **Frontend:** Vercel, Netlify, Cloudflare Pages
- **Backend:** Railway, Render, DigitalOcean App Platform, AWS
- **Database:** Railway PostgreSQL, DigitalOcean Managed DB, AWS RDS
- **Redis:** Railway Redis, Upstash, AWS ElastiCache

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Spotify Web API](https://developer.spotify.com/documentation/web-api/) for providing the data
- [React](https://reactjs.org/) and [Node.js](https://nodejs.org/) communities
- [Prisma](https://www.prisma.io/) for the amazing ORM
- All open-source libraries used in this project

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/yourusername/tracktune](https://github.com/yourusername/tracktune)

---

<div align="center">

Made with ❤️ and lots of ☕

**⭐ Star this repo if you find it helpful!**

</div>
