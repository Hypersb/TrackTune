# 🚀 Quick Start Guide

## ✅ What's Already Done

- ✅ Dependencies installed (backend & frontend)
- ✅ Prisma Client generated
- ✅ Environment files created (.env)
- ✅ TypeScript configured

## 📝 Before You Start

### 1. Get Spotify API Credentials

1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Click "Create App"
3. Fill in the details:
   - **App Name**: TrackTune
   - **App Description**: Music listening analytics
   - **Redirect URI**: `http://localhost:5000/api/auth/callback`
4. Copy your **Client ID** and **Client Secret**

### 2. Configure Backend Environment

Edit `backend\.env` and add your Spotify credentials:

```env
SPOTIFY_CLIENT_ID=your_client_id_here
SPOTIFY_CLIENT_SECRET=your_client_secret_here
```

## 🗄️ Database Setup (Choose One)

### Option A: Using Docker (Recommended)

```powershell
# Start PostgreSQL and Redis
docker-compose up -d postgres redis

# Wait a few seconds, then run migrations
cd backend
npx prisma migrate dev --name init
```

### Option B: Local PostgreSQL

1. Install PostgreSQL 15+ locally
2. Create a database named `tracktune`
3. Update `DATABASE_URL` in `backend\.env`
4. Run migrations:
   ```powershell
   cd backend
   npx prisma migrate dev --name init
   ```

## 🎯 Running the Application

### Terminal 1 - Backend
```powershell
cd backend
npm run dev
```
Backend will start on: **http://localhost:5000**

### Terminal 2 - Frontend
```powershell
cd frontend
npm run dev
```
Frontend will start on: **http://localhost:3000**

## 🎉 First Time Use

1. Open http://localhost:3000
2. Click "Login with Spotify"
3. Authorize the application
4. You'll be redirected to your dashboard
5. Click "Sync Now" to fetch your listening history

## 🐛 Troubleshooting

### TypeScript Errors in VSCode
- Press `Ctrl+Shift+P`
- Type "Restart TypeScript Server"
- Press Enter

### Port Already in Use
```powershell
# Backend (port 5000)
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# Frontend (port 3000)
netstat -ano | findstr :3000
taskkill /PID <process_id> /F
```

### Database Connection Error
- Make sure PostgreSQL is running
- Check `DATABASE_URL` in `.env`
- Verify credentials are correct

### Spotify Auth Not Working
- Check redirect URI in Spotify Dashboard
- Must be exactly: `http://localhost:5000/api/auth/callback`
- Check credentials in `backend\.env`

## 📊 Prisma Studio (Database GUI)

```powershell
cd backend
npx prisma studio
```
Opens at: **http://localhost:5555**

## 🛑 Stopping Everything

```powershell
# Stop Docker containers
docker-compose down

# Or stop without removing containers
docker-compose stop
```

## 📱 Features Available

- ✅ Dashboard with listening stats
- ✅ Top tracks and artists
- ✅ Listening history
- ✅ Analytics with charts
- ✅ Audio features analysis
- ✅ Time-series visualizations
- ✅ Personalized insights

## 🎵 Enjoy Your Music Analytics!

Need help? Check the main README.md for more details.
