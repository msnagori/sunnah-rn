import { getDB } from './db';
import { initialCategories, initialItems } from '@/utils/mockData';

export const syncDataFromServer = async () => {
  const db = getDB();

  await db.withTransactionAsync(async () => {
    for (const cat of initialCategories) {
      await db.runAsync(
        'INSERT OR REPLACE INTO Categories (id, type, title, count) VALUES (?, ?, ?, ?)',
        [cat.id, cat.type, cat.title, cat.count || 0]
      );
    }

    for (const item of initialItems) {
      await db.runAsync(
        `INSERT OR REPLACE INTO Items 
        (id, categoryId, title, author, subtitle, duration, pages, url, localPath, isDownloaded) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          item.id,
          item.categoryId,
          item.title,
          (item as any).author || null,
          (item as any).subtitle || null,
          (item as any).duration || null,
          (item as any).pages || null,
          (item as any).url || null,
          (item as any).localPath || null,
          item.isDownloaded ? 1 : 0
        ]
      );
    }
  });

  return true;
};

export const getCategoriesByType = async (type: string) => {
  const db = getDB();
  return await db.getAllAsync('SELECT * FROM Categories WHERE type = ?', [type]);
};

export const getItemsByCategory = async (categoryId: string) => {
  const db = getDB();
  return await db.getAllAsync('SELECT * FROM Items WHERE categoryId = ?', [categoryId]);
};
