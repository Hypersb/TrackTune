# TrackTune Setup Script for Windows

Write-Host "🎵 Setting up TrackTune..." -ForegroundColor Green

# Check if Docker is running (optional)
Write-Host "`n📦 Checking Docker..." -ForegroundColor Cyan
$dockerRunning = docker info 2>$null
if ($dockerRunning) {
    Write-Host "✓ Docker is running" -ForegroundColor Green
    
    Write-Host "`n🐘 Starting PostgreSQL and Redis..." -ForegroundColor Cyan
    docker-compose up -d postgres redis
    
    Write-Host "⏳ Waiting for database to be ready..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
} else {
    Write-Host "⚠ Docker not running. You'll need to set up PostgreSQL and Redis manually." -ForegroundColor Yellow
}

# Backend setup
Write-Host "`n🔧 Setting up Backend..." -ForegroundColor Cyan
Set-Location backend

if (!(Test-Path .env)) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "⚠ Please edit backend\.env and add your Spotify credentials!" -ForegroundColor Yellow
}

Write-Host "Generating Prisma Client..." -ForegroundColor Yellow
npx prisma generate

if ($dockerRunning) {
    Write-Host "Running database migrations..." -ForegroundColor Yellow
    npx prisma migrate dev --name init
}

Set-Location ..

# Frontend setup
Write-Host "`n⚛️ Setting up Frontend..." -ForegroundColor Cyan
Set-Location frontend

if (!(Test-Path .env)) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    Copy-Item .env.example .env
}

Set-Location ..

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "`nNext steps:" -ForegroundColor Cyan
Write-Host "1. Edit backend\.env with your Spotify API credentials" -ForegroundColor White
Write-Host "2. Get credentials from: https://developer.spotify.com/dashboard" -ForegroundColor White
Write-Host "3. Run backend: cd backend && npm run dev" -ForegroundColor White
Write-Host "4. Run frontend: cd frontend && npm run dev" -ForegroundColor White
Write-Host "`n🎵 Happy coding!" -ForegroundColor Green
