import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export const initDB = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('sunnah_v1.db');
  }
  
  // Create tables if they don't exist
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    
    CREATE TABLE IF NOT EXISTS Categories (
      id TEXT PRIMARY KEY NOT NULL,
      type TEXT NOT NULL, -- 'audio' | 'ebook' | 'sunnah'
      title TEXT NOT NULL,
      count INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS Items (
      id TEXT PRIMARY KEY NOT NULL,
      categoryId TEXT NOT NULL,
      title TEXT NOT NULL,
      author TEXT,
      subtitle TEXT,
      duration TEXT,
      pages INTEGER,
      url TEXT,
      localPath TEXT,
      isDownloaded INTEGER DEFAULT 0
    );
  `);
  
  return db;
};

export const getDB = () => {
  if (!db) throw new Error('DB not initialized');
  return db;
};
