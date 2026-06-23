import { dbService } from '../services/DatabaseService';
import { fileService } from '../services/FileService';
import { syncService } from '../services/sync/SyncService';
import { EbookCategory, EbookDetail } from '../types/media';

class EbookRepository {
  /**
   * Get all Ebook Categories
   */
  async getCategories(page: number = 1, limit: number = 20, search?: string): Promise<{ items: EbookCategory[]; hasMore: boolean }> {
    let apiItemsCount = 0;
    const isOnline = await syncService.isOnline();

    // Sync the specific page if online
    if (isOnline) {
      apiItemsCount = await syncService.syncEbookCategoriesPage(page, limit, search, true);
    }

    const offset = (page - 1) * limit;
    const db = dbService.database;

    let query = 'SELECT * FROM ebook_categories';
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
      ebookCount: row.ebookCount,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    }));

    const hasMore = isOnline ? (apiItemsCount >= limit) : (items.length >= limit);

    return { items, hasMore };
  }

  /**
   * Get Ebooks by Category
   */
  async getEbooksByCategory(categoryId: string, page: number = 1, limit: number = 20, search?: string, onLocalData?: (data: { items: EbookDetail[]; hasMore: boolean }) => void): Promise<{ items: EbookDetail[]; hasMore: boolean }> {
    const offset = (page - 1) * limit;
    const db = dbService.database;
    let query = 'SELECT * FROM ebooks WHERE categoryId = ?';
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
        author: row.author,
        description: row.description,
        thumbnailUrl: row.thumbnailUrl,
        fileUrl: row.fileUrl,
        lastUpdated: row.lastUpdated,
        totalPDFPages: row.totalPDFPages,
        categoryName: row.categoryName,
        categoryId: row.categoryId,
        order: row.order_index,
        localPath: row.localPath,
        isDownloaded: !!row.localPath
      }));
      onLocalData({ items: localItems, hasMore: localItems.length >= limit });
    }

    let apiItemsCount = 0;
    const isOnline = await syncService.isOnline();

    if (isOnline) {
      apiItemsCount = await syncService.syncEbooksPage(page, limit, categoryId, search, true);
    }

    // Final fetch after potential sync
    const rows = await db.getAllAsync<any>(query, params);

    const items = rows.map(row => ({
      id: row.id,
      title: row.title,
      author: row.author,
      description: row.description,
      thumbnailUrl: row.thumbnailUrl,
      fileUrl: row.fileUrl,
      lastUpdated: row.lastUpdated,
      totalPDFPages: row.totalPDFPages,
      categoryName: row.categoryName,
      categoryId: row.categoryId,
      order: row.order_index,
      localPath: row.localPath,
      isDownloaded: !!row.localPath
    }));

    const hasMore = isOnline ? (apiItemsCount >= limit) : (items.length >= limit);

    return { items, hasMore };
  }

  /**
   * Get Ebook by ID
   */
  async getEbookById(id: string): Promise<EbookDetail | null> {
    const db = dbService.database;
    const row = await db.getFirstAsync<any>('SELECT * FROM ebooks WHERE id = ? AND isActive = 1 AND isDeleted = 0', [id]);
    if (!row) return null;

    return {
      id: row.id,
      title: row.title,
      author: row.author,
      description: row.description,
      thumbnailUrl: row.thumbnailUrl,
      fileUrl: row.fileUrl,
      lastUpdated: row.lastUpdated,
      totalPDFPages: row.totalPDFPages,
      categoryName: row.categoryName,
      categoryId: row.categoryId,
      order: row.order_index,
      localPath: row.localPath,
      isDownloaded: !!row.localPath,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    };
  }

  /**
   * Download and Cache Ebook
   */
  async downloadEbook(ebookId: string): Promise<string | null> {
    const db = dbService.database;
    const ebook = await db.getFirstAsync<any>('SELECT * FROM ebooks WHERE id = ? AND isActive = 1 AND isDeleted = 0', [ebookId]);
    
    if (!ebook || !ebook.fileUrl) return null;

    const localUri = await fileService.downloadMedia(ebook.fileUrl, ebookId, 'ebook', true);
    
    if (localUri) {
      await db.runAsync('UPDATE ebooks SET localPath = ? WHERE id = ?', [localUri, ebookId]);
      return localUri;
    }
    
    return null;
  }
}

export const ebookRepository = new EbookRepository();
