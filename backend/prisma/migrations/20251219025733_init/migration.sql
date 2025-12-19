-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "spotify_user_id" TEXT NOT NULL,
    "display_name" TEXT,
    "email" TEXT,
    "profile_image_url" TEXT,
    "country" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "spotify_tokens" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "access_token" TEXT NOT NULL,
    "refresh_token" TEXT NOT NULL,
    "expires_at" DATETIME NOT NULL,
    "scope" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "spotify_tokens_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "listening_history" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "track_id" TEXT NOT NULL,
    "played_at" DATETIME NOT NULL,
    "duration_ms" INTEGER,
    "context_type" TEXT,
    "context_uri" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "listening_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "listening_history_track_id_fkey" FOREIGN KEY ("track_id") REFERENCES "tracks" ("track_id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "tracks" (
    "track_id" TEXT NOT NULL PRIMARY KEY,
    "track_name" TEXT NOT NULL,
    "artist_id" TEXT,
    "artist_name" TEXT,
    "album_id" TEXT,
    "album_name" TEXT,
    "duration_ms" INTEGER,
    "popularity" INTEGER,
    "preview_url" TEXT,
    "release_date" DATETIME,
    "acousticness" REAL,
    "danceability" REAL,
    "energy" REAL,
    "instrumentalness" REAL,
    "key" INTEGER,
    "liveness" REAL,
    "loudness" REAL,
    "mode" INTEGER,
    "speechiness" REAL,
    "tempo" REAL,
    "time_signature" INTEGER,
    "valence" REAL,
    "genres" TEXT,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "artists" (
    "artist_id" TEXT NOT NULL PRIMARY KEY,
    "artist_name" TEXT NOT NULL,
    "genres" TEXT,
    "popularity" INTEGER,
    "image_url" TEXT,
    "followers" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "user_daily_stats" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "date" DATETIME NOT NULL,
    "total_listening_time_ms" BIGINT NOT NULL,
    "unique_tracks_count" INTEGER NOT NULL,
    "unique_artists_count" INTEGER NOT NULL,
    "top_genre" TEXT,
    "avg_energy" REAL,
    "avg_valence" REAL,
    "avg_danceability" REAL,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "user_daily_stats_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "recommendations" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "track_id" TEXT NOT NULL,
    "score" REAL NOT NULL,
    "reason" TEXT,
    "generated_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "clicked" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "recommendations_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "insights" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "user_id" TEXT NOT NULL,
    "insight_type" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "metadata" TEXT,
    "generated_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "viewed" BOOLEAN NOT NULL DEFAULT false,
    CONSTRAINT "insights_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "users_spotify_user_id_key" ON "users"("spotify_user_id");

-- CreateIndex
CREATE INDEX "listening_history_user_id_played_at_idx" ON "listening_history"("user_id", "played_at");

-- CreateIndex
CREATE INDEX "listening_history_track_id_idx" ON "listening_history"("track_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_daily_stats_user_id_date_key" ON "user_daily_stats"("user_id", "date");

-- CreateIndex
CREATE INDEX "recommendations_user_id_generated_at_idx" ON "recommendations"("user_id", "generated_at");
