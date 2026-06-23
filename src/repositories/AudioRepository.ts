import { dbService } from '../services/DatabaseService';
import { fileService } from '../services/FileService';
import { syncService } from '../services/sync/SyncService';
import { AudioCategory, AudioItem } from '../types/media';

class AudioRepository {
  /**
   * Get all Audio Categories
   */
  async getCategories(page: number = 1, limit: number = 20, search?: string): Promise<{ items: AudioCategory[]; hasMore: boolean }> {
    let apiItemsCount = 0;
    const isOnline = await syncService.isOnline();

    // Sync the specific page if online
    if (isOnline) {
      apiItemsCount = await syncService.syncAudioCategoriesPage(page, limit, search, true);
    }

    const offset = (page - 1) * limit;
    const db = dbService.database;

    let query = 'SELECT * FROM audio_categories';
    const params: any[] = [];

    if (search) {
      query += ' WHERE name LIKE ? AND isActive = 1 AND isDeleted = 0';
      params.push(`%${search}%`);
    } else {
      query += ' WHERE isActive = 1 AND isDeleted = 0';
    }

    query += ' LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const rows = await db.getAllAsync<any>(query, params);
    
    const items = rows.map(row => ({
      id: row.id,
      name: row.name,
      iconUrl: row.iconUrl,
      lastUpdated: row.lastUpdated,
      audioCount: row.audioCount,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    }));

    const hasMore = isOnline ? (apiItemsCount >= limit) : (items.length >= limit);

    return { items, hasMore };
  }

  /**
   * Get Audios by Category
   */
  async getAudiosByCategory(categoryId: string, page: number = 1, limit: number = 20, search?: string, onLocalData?: (data: { items: AudioItem[]; hasMore: boolean }) => void): Promise<{ items: AudioItem[]; hasMore: boolean }> {
    const offset = (page - 1) * limit;
    const db = dbService.database;
    let query = 'SELECT * FROM audios WHERE categoryId = ?';
    const params: any[] = [categoryId];

    if (search) {
      query += ' AND title LIKE ? AND isActive = 1 AND isDeleted = 0';
      params.push(`%${search}%`);
    } else {
      query += ' AND isActive = 1 AND isDeleted = 0';
    }

    query += ' ORDER BY order_index ASC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    // Initial local fetch for Stale-While-Revalidate
    if (onLocalData) {
      const localRows = await db.getAllAsync<any>(query, params);
      const localItems = localRows.map(row => ({
        id: row.id,
        title: row.title,
        thumbnailUrl: row.thumbnailUrl,
        order: row.order_index,
        categoryId: row.categoryId,
        description: row.description,
        fileUrl: row.fileUrl,
        duration: row.duration,
        lastUpdated: row.lastUpdated,
        categoryName: '',
        localPath: row.localPath
      }));
      onLocalData({ items: localItems, hasMore: localItems.length >= limit });
    }

    let apiItemsCount = 0;
    const isOnline = await syncService.isOnline();

    if (isOnline) {
      apiItemsCount = await syncService.syncAudiosPage(page, limit, categoryId, search, true);
    }

    // Final fetch after potential sync
    const rows = await db.getAllAsync<any>(query, params);

    const items = rows.map(row => ({
      id: row.id,
      title: row.title,
      thumbnailUrl: row.thumbnailUrl,
      order: row.order_index,
      categoryId: row.categoryId,
      description: row.description,
      fileUrl: row.fileUrl,
      duration: row.duration,
      lastUpdated: row.lastUpdated,
      categoryName: '', // Optional: join with category if needed
      localPath: row.localPath
    }));

    const hasMore = isOnline ? (apiItemsCount >= limit) : (items.length >= limit);

    return { items, hasMore };
  }

  /**
   * Get Audio by ID
   */
  async getAudioById(id: string): Promise<AudioItem | null> {
    const db = dbService.database;
    const row = await db.getFirstAsync<any>('SELECT * FROM audios WHERE id = ? AND isActive = 1 AND isDeleted = 0', [id]);
    if (!row) return null;

    return {
      id: row.id,
      title: row.title,
      thumbnailUrl: row.thumbnailUrl,
      order: row.order_index,
      categoryId: row.categoryId,
      description: row.description,
      fileUrl: row.fileUrl,
      duration: row.duration,
      lastUpdated: row.lastUpdated,
      categoryName: '',
      localPath: row.localPath,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    };
  }

  /**
   * Download and Cache Audio
   */
  async downloadAudio(audioId: string): Promise<string | null> {
    const db = dbService.database;
    const audio = await db.getFirstAsync<any>('SELECT * FROM audios WHERE id = ? AND isActive = 1 AND isDeleted = 0', [audioId]);
    
    if (!audio || !audio.fileUrl) return null;

    const localUri = await fileService.downloadMedia(audio.fileUrl, audioId, 'audio', true);
    
    if (localUri) {
      await db.runAsync('UPDATE audios SET localPath = ? WHERE id = ?', [localUri, audioId]);
      return localUri;
    }
    
    return null;
  }
}

export const audioRepository = new AudioRepository();
