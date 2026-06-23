import { dbService } from '../services/DatabaseService';
import { fileService } from '../services/FileService';
import { syncService } from '../services/sync/SyncService';
import { SunnahDetail, SunnahItem, SunnahPoint } from '../types/sunnah';

class SunnahRepository {
  /**
   * Get all Sunnahs (Index)
   */
  async getAllSunnahs(page: number = 1, limit: number = 20, search?: string): Promise<{ items: SunnahItem[]; hasMore: boolean }> {
    let apiItemsCount = 0;
    const isOnline = await syncService.isOnline();

    // Sync the specific page if online
    if (isOnline) {
      apiItemsCount = await syncService.syncSunnahPage(page, limit, search, true);
    }

    const offset = (page - 1) * limit;
    const db = dbService.database;
    
    let query = 'SELECT * FROM sunnahs';
    const params: any[] = [];
    
    if (search) {
      query += ' WHERE title LIKE ? AND isActive = 1 AND isDeleted = 0';
      params.push(`%${search}%`);
    } else {
      query += ' WHERE isActive = 1 AND isDeleted = 0';
    }
    
    query += ' ORDER BY order_index ASC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const rows = await db.getAllAsync<any>(query, params);
    
    const items = rows.map(row => ({
      id: row.id,
      title: row.title,
      iconUrl: row.iconUrl,
      order: row.order_index,
      no_of_points: row.no_of_points,
      lastUpdated: row.lastUpdated,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    }));

    // If we synced, hasMore depends on API count. 
    // If we didn't sync (offline), hasMore depends on DB result length.
    const hasMore = isOnline ? (apiItemsCount >= limit) : (items.length >= limit);

    return { items, hasMore };
  }

  /**
   * Get Sunnah Detail locally without syncing
   */
  async getSunnahDetailLocal(id: string): Promise<SunnahDetail | null> {
    const db = dbService.database;
    
    // Fetch detail
    const detailRow = await db.getFirstAsync<any>('SELECT * FROM sunnah_details WHERE id = ? AND isActive = 1 AND isDeleted = 0', [id]);
    if (!detailRow) return null;

    // Fetch points
    const pointRows = await db.getAllAsync<any>('SELECT * FROM sunnah_points WHERE sunnahId = ? AND isActive = 1 AND isDeleted = 0 ORDER BY order_index ASC', [id]);
    
    const points: SunnahPoint[] = pointRows.map(row => ({
      id: row.id,
      sunnahId: row.sunnahId,
      title: row.title,
      type: row.type as any,
      order: row.order_index,
      fileUrl: row.fileUrl,
      fileName: row.fileName,
      isMultiTextPoints: row.isMultiTextPoints === 1,
      text: JSON.parse(row.text_json || '[]'),
      localPath: row.localPath,
      isActive: row.isActive === 1,
      isDeleted: row.isDeleted === 1
    }));

    return {
      _id: detailRow.id,
      title: detailRow.title,
      description: detailRow.description,
      iconUrl: detailRow.iconUrl,
      order: detailRow.order_index,
      lastUpdated: detailRow.lastUpdated,
      createdAt: detailRow.createdAt,
      updatedAt: detailRow.updatedAt,
      points: points
    };
  }

  /**
   * Get Sunnah Detail by ID (Points) with Sync
   */
  async getSunnahDetail(id: string): Promise<SunnahDetail | null> {
    if (await syncService.isOnline()) {
      await syncService.syncSunnahDetail(id, true);
    }
    return this.getSunnahDetailLocal(id);
  }

  /**
   * Download and Cache Sunnah PDF
   */
  async downloadSunnahPdf(pointId: string): Promise<string | null> {
    const db = dbService.database;
    const point = await db.getFirstAsync<any>('SELECT * FROM sunnah_points WHERE id = ? AND isActive = 1 AND isDeleted = 0', [pointId]);
    
    if (!point || !point.fileUrl) return null;

    const localUri = await fileService.downloadMedia(point.fileUrl, pointId, 'sunnah_pdf', true);
    
    if (localUri) {
      await db.runAsync('UPDATE sunnah_points SET localPath = ? WHERE id = ?', [localUri, pointId]);
      return localUri;
    }
    
    return null;
  }

  /**
   * Download and Cache Sunnah Audio
   */
  async downloadSunnahAudio(pointId: string): Promise<string | null> {
    const db = dbService.database;
    const point = await db.getFirstAsync<any>('SELECT * FROM sunnah_points WHERE id = ? AND isActive = 1 AND isDeleted = 0', [pointId]);
    
    if (!point || !point.fileUrl) return null;

    const localUri = await fileService.downloadMedia(point.fileUrl, pointId, 'audio', true);
    
    if (localUri) {
      await db.runAsync('UPDATE sunnah_points SET localPath = ? WHERE id = ?', [localUri, pointId]);
      return localUri;
    }
    
    return null;
  }
}

export const sunnahRepository = new SunnahRepository();
