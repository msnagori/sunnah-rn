import { dbService } from '../services/DatabaseService';
import { fileService } from '../services/FileService';
import { syncService } from '../services/sync/SyncService';
import { GalleryItem } from '../types/media';

class GalleryRepository {
  /**
   * Get Gallery Categories
   */
  async getCategories(page: number = 1, limit: number = 20, search?: string): Promise<{ items: any[]; hasMore: boolean }> {
    let apiItemsCount = 0;
    const isOnline = await syncService.isOnline();

    // Sync the specific page if online
    if (isOnline) {
      apiItemsCount = await syncService.syncGalleryCategoriesPage(page, limit, search, true);
    }

    const offset = (page - 1) * limit;
    const db = dbService.database;

    let query = 'SELECT * FROM gallery_categories';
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
      galleryCount: row.galleryCount,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    }));

    const hasMore = isOnline ? (apiItemsCount >= limit) : (items.length >= limit);

    return { items, hasMore };
  }

  /**
   * Get Gallery Items
   */
  async getGalleryItems(page: number = 1, limit: number = 20, search?: string, categoryId?: string, onLocalData?: (data: { items: GalleryItem[]; hasMore: boolean }) => void): Promise<{ items: GalleryItem[]; hasMore: boolean }> {
    const offset = (page - 1) * limit;
    const db = dbService.database;

    let query = 'SELECT * FROM gallery';
    const params: any[] = [];

    const conditions: string[] = ['isActive = 1', 'isDeleted = 0'];
    if (search) {
      conditions.push('title LIKE ?');
      params.push(`%${search}%`);
    }
    if (categoryId) {
      conditions.push('categoryId = ?');
      params.push(categoryId);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' LIMIT ? OFFSET ?';
    params.push(limit, offset);

    // Initial local fetch for Stale-While-Revalidate
    if (onLocalData) {
      const localRows = await db.getAllAsync<any>(query, params);
      const localItems = localRows.map(row => ({
        id: row.id,
        categoryId: row.categoryId,
        title: row.title,
        imageUrl: row.imageUrl,
        thumbnailUrl: row.thumbnailUrl,
        description: row.description,
        lastUpdated: row.lastUpdated,
        localPath: row.localPath,
        isActive: row.isActive === 1,
        isDeleted: row.isDeleted === 1
      }));
      onLocalData({ items: localItems, hasMore: localItems.length >= limit });
    }

    let apiItemsCount = 0;
    const isOnline = await syncService.isOnline();

    // Sync the specific page if online
    if (isOnline) {
      apiItemsCount = await syncService.syncGalleryPage(page, limit, categoryId, search, true);
    }

    // Final fetch after potential sync
    const rows = await db.getAllAsync<any>(query, params);
    
    const items = rows.map(row => ({
      id: row.id,
      categoryId: row.categoryId,
      title: row.title,
      imageUrl: row.imageUrl,
      thumbnailUrl: row.thumbnailUrl,
      description: row.description,
      lastUpdated: row.lastUpdated,
      localPath: row.localPath,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    }));

    const hasMore = isOnline ? (apiItemsCount >= limit) : (items.length >= limit);

    return { items, hasMore };
  }

  /**
   * Get Gallery Item by ID
   */
  async getGalleryItemById(id: string): Promise<GalleryItem | null> {
    const db = dbService.database;
    const row = await db.getFirstAsync<any>('SELECT * FROM gallery WHERE id = ? AND isActive = 1 AND isDeleted = 0', [id]);
    if (!row) return null;

    return {
      id: row.id,
      title: row.title,
      imageUrl: row.imageUrl,
      thumbnailUrl: row.thumbnailUrl,
      description: row.description,
      lastUpdated: row.lastUpdated,
      localPath: row.localPath,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    };
  }

  /**
   * Download and Cache Gallery Image
   */
  async downloadGalleryImage(galleryId: string): Promise<string | null> {
    const db = dbService.database;
    const item = await db.getFirstAsync<any>('SELECT * FROM gallery WHERE id = ? AND isActive = 1 AND isDeleted = 0', [galleryId]);
    
    if (!item || !item.imageUrl) return null;

    const localUri = await fileService.downloadMedia(item.imageUrl, galleryId, 'gallery', true);
    
    if (localUri) {
      await db.runAsync('UPDATE gallery SET localPath = ? WHERE id = ?', [localUri, galleryId]);
      return localUri;
    }
    
    return null;
  }
}

export const galleryRepository = new GalleryRepository();
