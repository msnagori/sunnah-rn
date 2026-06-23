import { DatabaseService } from '../services/DatabaseService';

export type FavouriteType = 'audio' | 'ebook' | 'gallery';

class FavouriteRepositoryImpl {
  async toggleFavourite(item: any, type: FavouriteType): Promise<boolean> {
    const isFav = await DatabaseService.isFavourite(item.id, type);
    if (isFav) {
      await DatabaseService.removeFavourite(item.id, type);
      return false;
    } else {
      await DatabaseService.addFavourite(item.id, type, item);
      return true;
    }
  }

  async getFavouritesByType(type: FavouriteType): Promise<any[]> {
    return await DatabaseService.getFavouritesByType(type);
  }

  async isFavourite(itemId: string, type: FavouriteType): Promise<boolean> {
    return await DatabaseService.isFavourite(itemId, type);
  }
}

export const favouriteRepository = new FavouriteRepositoryImpl();
