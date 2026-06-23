import NetInfo from '@react-native-community/netinfo';
import { Image } from 'expo-image';
import { dbService } from '../DatabaseService';
import { ApiService } from '../api/apiService';
import { API_ENDPOINTS } from '../api/endpoints';
import { ApiResponse } from '../api/types';

class SyncService {
  /**
   * Check if device is online
   */
  async isOnline(): Promise<boolean> {
    const state = await NetInfo.fetch();
    // isInternetReachable can be null on iOS simulator or momentarily on devices,
    // so we rely primarily on isConnected. If the API fails, it will be caught anyway.
    return state.isConnected === true;
  }

  private activeSyncs: Map<string, Promise<any>> = new Map();
  
  /**
   * Prefetch images for offline availability
   */
  private prefetchImages(urls: (string | undefined)[]) {
    const validUrls = urls.filter(url => url && !url.includes('localhost'));
    if (validUrls.length > 0) {
      Image.prefetch(validUrls as string[]);
    }
  }

  /**
   * Generic sync method with lastupdated support
   */
  private async syncEntity<T>(
    entityKey: string,
    endpoint: string,
    tableName: string,
    upsertSql: string,
    paramsMapper: (item: T) => any[],
    showToast: boolean = false
  ): Promise<number> {
    if (this.activeSyncs.has(entityKey)) {
      console.log(`Sync for ${entityKey} already in progress, skipping...`);
      return this.activeSyncs.get(entityKey) as Promise<number>;
    }
    
    const syncPromise = (async () => {
      if (!(await this.isOnline())) return 0;

      try {
      // Temporarily disabled lastSync for testing deletions
      // const lastSync = await dbService.getMeta(`sync_${entityKey}`);
      // const config = lastSync ? { headers: { 'lastupdated': lastSync } } : {};
      const config = {};

      const response = await ApiService.get<ApiResponse<T[]>>(endpoint, config);
      
      let items: T[] = [];
      if (response.status && response.data) {
        if (Array.isArray(response.data)) {
          items = response.data;
        } else if (typeof response.data === 'object' && Array.isArray((response.data as any).results)) {
          items = (response.data as any).results;
        }

        if (items.length > 0) {
          const db = dbService.database;

          try {
            // Use the global database lock to ensure serial access across ALL db operations
            await dbService.withLock(async () => {
              await db.withTransactionAsync(async () => {
                for (const item of items) {
                  const itemId = (item as any).id || (item as any)._id;
                  const isDeleted = (item as any).deleted === true || (item as any).isDeleted === true;
                  
                  if (isDeleted) {
                    if (itemId) {
                      await db.runAsync(`DELETE FROM ${tableName} WHERE id = ?`, [itemId]);
                    }
                  } else {
                    try {
                      // Map undefined to null to prevent native bridge crashes (especially on Android)
                      const params = paramsMapper(item).map(p => p === undefined ? null : p);
                      await db.runAsync(upsertSql, params);
                    } catch (rowError) {
                      console.error(`Error processing item ${itemId} from ${entityKey} in ${tableName}:`, rowError);
                      throw rowError; 
                    }
                  }
                }

                // Update last sync time INSIDE the transaction for atomicity and to avoid race conditions
                await db.runAsync(
                  'INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)',
                  [`sync_${entityKey}`, new Date().toISOString()]
                );
              });
            });
          } catch (txError) {
            console.error(`Sync failed for ${entityKey}:`, txError);
          }
        }
      }
      return items.length;
    } catch (error: any) {
      console.log(`Sync process failed for ${entityKey}:`, error);
      /* if (showToast && error && error.message && error.message.includes('Network Error')) {
        Toast.show({
          type: 'error',
          text1: 'Network Error',
          text2: 'Please check your internet connection.',
        });
      } */
      return 0;
    } finally {
        this.activeSyncs.delete(entityKey);
      }
    })();

    this.activeSyncs.set(entityKey, syncPromise);
    return syncPromise;
  }

  /**
   * Sync All Master Data (Initial setup - syncs page 1 of each)
   */
  async syncMasterData() {
    await dbService.initDB();
    await this.syncSunnahPage(1);
    await this.syncAudioCategoriesPage(1);
    await this.syncEbookCategoriesPage(1);
    await this.syncAudiosPage(1);
    await this.syncEbooksPage(1);
    await this.syncGalleryCategoriesPage(1);
    await this.syncGalleryPage(1);
  }

  async syncSunnahPage(page: number = 1, limit: number = 10, search: string = "", showToast: boolean = false) {
    let url = `${API_ENDPOINTS.SUNNAH}?page=${page}&limit=${limit}&sortBy=order:asc`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return this.syncEntity(
      `sunnahs_p${page}_s${search}`,
      url,
      'sunnahs',
      'INSERT OR REPLACE INTO sunnahs (id, title, iconUrl, order_index, no_of_points, lastUpdated, isActive, isDeleted) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      (item: any) => {
        if (item.iconUrl) this.prefetchImages([item.iconUrl]);
        return [item.id || item._id, item.title, item.iconUrl, item.order, item.no_of_points, item.lastUpdated, item.isActive !== false ? 1 : 0, 0]
      },
      showToast
    );
  }

  async syncAudioCategoriesPage(page: number = 1, limit: number = 10, search: string = "", showToast: boolean = false) {
    let url = `${API_ENDPOINTS.AUDIO_CATEGORIES}?page=${page}&limit=${limit}&sortBy=order:asc`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return this.syncEntity(
      `audio_cats_p${page}_s${search}`,
      url,
      'audio_categories',
      'INSERT OR REPLACE INTO audio_categories (id, name, iconUrl, lastUpdated, audioCount, isActive, isDeleted) VALUES (?, ?, ?, ?, ?, ?, ?)',
      (item: any) => {
        if (item.iconUrl) this.prefetchImages([item.iconUrl]);
        return [item.id || item._id, item.name, item.iconUrl, item.lastUpdated, item.audioCount, item.isActive !== false ? 1 : 0, 0]
      },
      showToast
    );
  }

  async syncEbookCategoriesPage(page: number = 1, limit: number = 10, search: string = "", showToast: boolean = false) {
    let url = `${API_ENDPOINTS.EBOOK_CATEGORIES}?page=${page}&limit=${limit}&sortBy=order:asc`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return this.syncEntity(
      `ebook_cats_p${page}_s${search}`,
      url,
      'ebook_categories',
      'INSERT OR REPLACE INTO ebook_categories (id, name, iconUrl, lastUpdated, ebookCount, isActive, isDeleted) VALUES (?, ?, ?, ?, ?, ?, ?)',
      (item: any) => {
        if (item.iconUrl) this.prefetchImages([item.iconUrl]);
        return [item.id || item._id, item.name, item.iconUrl, item.lastUpdated, item.ebookCount, item.isActive !== false ? 1 : 0, 0]
      },
      showToast
    );
  }

  async syncAudiosPage(page: number = 1, limit: number = 10, categoryId?: string, search: string = "", showToast: boolean = false) {
    let url = `${API_ENDPOINTS.AUDIO}?page=${page}&limit=${limit}&sortBy=order:asc`;
    if (categoryId) url += `&categoryId=${categoryId}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    
    return this.syncEntity(
      `audios_p${page}_${categoryId || 'all'}_s${search}`,
      url,
      'audios',
      `INSERT INTO audios (id, categoryId, title, thumbnailUrl, order_index, description, fileUrl, duration, lastUpdated, isActive, isDeleted) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
        categoryId = EXCLUDED.categoryId,
        title = EXCLUDED.title,
        thumbnailUrl = EXCLUDED.thumbnailUrl,
        order_index = EXCLUDED.order_index,
        description = EXCLUDED.description,
        localPath = CASE WHEN audios.fileUrl != EXCLUDED.fileUrl OR audios.lastUpdated != EXCLUDED.lastUpdated THEN NULL ELSE audios.localPath END,
        fileUrl = EXCLUDED.fileUrl,
        duration = EXCLUDED.duration,
        lastUpdated = EXCLUDED.lastUpdated,
        isActive = EXCLUDED.isActive,
        isDeleted = EXCLUDED.isDeleted`,
      (item: any) => {
        if (item.thumbnailUrl) this.prefetchImages([item.thumbnailUrl]);
        return [item.id || item._id, item.categoryId, item.title, item.thumbnailUrl, item.order, item.description, item.fileUrl, item.duration, item.lastUpdated, item.isActive !== false ? 1 : 0, 0]
      },
      showToast
    );
  }

  async syncEbooksPage(page: number = 1, limit: number = 10, categoryId?: string, search: string = "", showToast: boolean = false) {
    let url = `${API_ENDPOINTS.EBOOKS}?page=${page}&limit=${limit}&sortBy=order:asc`;
    if (categoryId) url += `&categoryId=${categoryId}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;

    return this.syncEntity(
      `ebooks_p${page}_${categoryId || 'all'}_s${search}`,
      url,
      'ebooks',
      `INSERT INTO ebooks (id, categoryId, title, author, description, thumbnailUrl, fileUrl, lastUpdated, totalPDFPages, categoryName, order_index, isActive, isDeleted) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
        categoryId = EXCLUDED.categoryId,
        title = EXCLUDED.title,
        author = EXCLUDED.author,
        description = EXCLUDED.description,
        thumbnailUrl = EXCLUDED.thumbnailUrl,
        localPath = CASE WHEN ebooks.fileUrl != EXCLUDED.fileUrl OR ebooks.lastUpdated != EXCLUDED.lastUpdated THEN NULL ELSE ebooks.localPath END,
        fileUrl = EXCLUDED.fileUrl,
        lastUpdated = EXCLUDED.lastUpdated,
        totalPDFPages = EXCLUDED.totalPDFPages,
        categoryName = EXCLUDED.categoryName,
        order_index = EXCLUDED.order_index,
        isActive = EXCLUDED.isActive,
        isDeleted = EXCLUDED.isDeleted`,
      (item: any) => {
        if (item.thumbnailUrl) this.prefetchImages([item.thumbnailUrl]);
        return [item.id || item._id, item.categoryId, item.title, item.author, item.description, item.thumbnailUrl, item.fileUrl, item.lastUpdated, item.totalPDFPages, item.categoryName, item.order, item.isActive !== false ? 1 : 0, 0]
      },
      showToast
    );
  }

  async syncGalleryCategoriesPage(page: number = 1, limit: number = 10, search: string = "", showToast: boolean = false) {
    let url = `${API_ENDPOINTS.GALLERY_CATEGORIES}?page=${page}&limit=${limit}&sortBy=order:asc`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return this.syncEntity(
      `gallery_cats_p${page}_s${search}`,
      url,
      'gallery_categories',
      'INSERT OR REPLACE INTO gallery_categories (id, name, iconUrl, lastUpdated, galleryCount, isActive, isDeleted) VALUES (?, ?, ?, ?, ?, ?, ?)',
      (item: any) => {
        if (item.iconUrl) this.prefetchImages([item.iconUrl]);
        return [item.id || item._id, item.name, item.iconUrl, item.lastUpdated, item.galleryCount, item.isActive !== false ? 1 : 0, 0]
      },
      showToast
    );
  }

  async syncGalleryPage(page: number = 1, limit: number = 10, categoryId?: string, search: string = "", showToast: boolean = false) {
    let url = `${API_ENDPOINTS.GALLERY}?page=${page}&limit=${limit}&sortBy=order:asc`;
    if (categoryId) url += `&categoryId=${categoryId}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;

    return this.syncEntity(
      `gallery_p${page}_${categoryId || 'all'}_s${search}`,
      url,
      'gallery',
      `INSERT INTO gallery (id, categoryId, title, imageUrl, thumbnailUrl, description, lastUpdated, isActive, isDeleted) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
        categoryId = EXCLUDED.categoryId,
        title = EXCLUDED.title,
        localPath = CASE WHEN gallery.imageUrl != EXCLUDED.imageUrl OR gallery.lastUpdated != EXCLUDED.lastUpdated THEN NULL ELSE gallery.localPath END,
        imageUrl = EXCLUDED.imageUrl,
        thumbnailUrl = EXCLUDED.thumbnailUrl,
        description = EXCLUDED.description,
        lastUpdated = EXCLUDED.lastUpdated,
        isActive = EXCLUDED.isActive,
        isDeleted = EXCLUDED.isDeleted`,
      (item: any) => {
        if (item.thumbnailUrl) this.prefetchImages([item.thumbnailUrl]);
        if (item.imageUrl) this.prefetchImages([item.imageUrl]);
        return [item.id || item._id, item.categoryId, item.title, item.imageUrl, item.thumbnailUrl, item.description, item.lastUpdated, item.isActive !== false ? 1 : 0, 0]
      },
      showToast
    );
  }

  /**
   * Sync specific Sunnah Detail (Points)
   */
  async syncSunnahDetail(sunnahId: string, showToast: boolean = false) {
    const entityKey = `sunnah_detail_${sunnahId}`;
    if (this.activeSyncs.has(entityKey)) {
      await this.activeSyncs.get(entityKey);
      return;
    }

    const syncPromise = (async () => {
      if (!(await this.isOnline())) return;

      try {
      const lastSync = await dbService.getMeta(`sync_sunnah_detail_${sunnahId}`);
      const config = lastSync ? { headers: { 'lastupdated': lastSync } } : {};
      
      const response = await ApiService.get<ApiResponse<any>>(API_ENDPOINTS.SUNNAH_DETAIL(sunnahId), config);
      
      if (response.status && response.data) {
        const detail = response.data;
        const db = dbService.database;

        // Use the global database lock
        await dbService.withLock(async () => {
          await db.withTransactionAsync(async () => {
             const detailId = detail.id || detail._id;
             // Upsert Sunnah Detail
             if (detail.isDeleted === true || detail.deleted === true) {
               await db.runAsync('DELETE FROM sunnah_details WHERE id = ?', [detailId]);
               await db.runAsync('DELETE FROM sunnah_points WHERE sunnahId = ?', [detailId]);
             } else {
               await db.runAsync(
                 'INSERT OR REPLACE INTO sunnah_details (id, title, description, iconUrl, order_index, lastUpdated, createdAt, updatedAt, isActive, isDeleted) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
                 [detailId, detail.title, detail.description, detail.iconUrl, detail.order, detail.lastUpdated, detail.createdAt, detail.updatedAt, detail.isActive !== false ? 1 : 0, 0]
               );
               
               if (detail.iconUrl) this.prefetchImages([detail.iconUrl]);
  
               // Upsert Points
               if (Array.isArray(detail.points)) {
                 // Delete local points that are no longer in the updated API response (stale points).
                 // This handles cases where the backend generates new _id's for points on every update.
                 const currentPointIds = detail.points.map((p: any) => p.id || p._id).filter(Boolean);
                 if (currentPointIds.length > 0) {
                   const placeholders = currentPointIds.map(() => '?').join(',');
                   await db.runAsync(`DELETE FROM sunnah_points WHERE sunnahId = ? AND id NOT IN (${placeholders})`, [detailId, ...currentPointIds]);
                 } else {
                   await db.runAsync('DELETE FROM sunnah_points WHERE sunnahId = ?', [detailId]);
                 }

                 for (const point of detail.points) {
                   const pointId = point.id || point._id;
                   if (point.isDeleted === true || point.deleted === true) {
                     await db.runAsync('DELETE FROM sunnah_points WHERE id = ?', [pointId]);
                   } else {
                    const pointParams = [pointId, detailId, point.title, point.type, point.order, point.fileUrl, point.fileName, point.isMultiTextPoints ? 1 : 0, JSON.stringify(point.text), point.isActive !== false ? 1 : 0, 0];
                    const safePointParams = pointParams.map(p => p === undefined ? null : p);

                    await db.runAsync(
                      `INSERT INTO sunnah_points (id, sunnahId, title, type, order_index, fileUrl, fileName, isMultiTextPoints, text_json, isActive, isDeleted)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                       ON CONFLICT(id) DO UPDATE SET
                        sunnahId = EXCLUDED.sunnahId,
                        title = EXCLUDED.title,
                        type = EXCLUDED.type,
                        order_index = EXCLUDED.order_index,
                        localPath = CASE WHEN sunnah_points.fileUrl != EXCLUDED.fileUrl THEN NULL ELSE sunnah_points.localPath END,
                        fileUrl = EXCLUDED.fileUrl,
                        fileName = EXCLUDED.fileName,
                        isMultiTextPoints = EXCLUDED.isMultiTextPoints,
                        text_json = EXCLUDED.text_json,
                        isActive = EXCLUDED.isActive,
                        isDeleted = EXCLUDED.isDeleted`,
                      safePointParams
                    );
                   }
                 }
               }
             }

             // Update last sync time INSIDE transaction
             await db.runAsync(
               'INSERT OR REPLACE INTO meta (key, value) VALUES (?, ?)',
               [`sync_sunnah_detail_${sunnahId}`, new Date().toISOString()]
             );
          });
        });
      }
    } catch (error: any) {
      console.log(`Sync failed for Sunnah Detail ${sunnahId}:`, error);
      /* if (showToast && error && error.message && error.message.includes('Network Error')) {
        Toast.show({
          type: 'error',
          text1: 'Network Error',
          text2: 'Please check your internet connection.',
        });
      } */
    } finally {
        this.activeSyncs.delete(entityKey);
      }
    })();

    this.activeSyncs.set(entityKey, syncPromise);
    return syncPromise;
  }
}

export const syncService = new SyncService();
