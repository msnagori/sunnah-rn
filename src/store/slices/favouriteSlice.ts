import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { favouriteRepository, FavouriteType } from '../../repositories/FavouriteRepository';

interface FavouriteState {
  ids: Record<FavouriteType, string[]>;
  items: Record<FavouriteType, any[]>;
  loading: boolean;
}

const initialState: FavouriteState = {
  ids: { audio: [], ebook: [], gallery: [] },
  items: { audio: [], ebook: [], gallery: [] },
  loading: false,
};

export const syncFavourites = createAsyncThunk(
  'favourite/syncAll',
  async () => {
    const audioItems = await favouriteRepository.getFavouritesByType('audio');
    const ebookItems = await favouriteRepository.getFavouritesByType('ebook');
    const galleryItems = await favouriteRepository.getFavouritesByType('gallery');

    return {
      audio: audioItems,
      ebook: ebookItems,
      gallery: galleryItems,
    };
  }
);

export const toggleFavourite = createAsyncThunk(
  'favourite/toggle',
  async ({ item, type }: { item: any; type: FavouriteType }) => {
    const isNowFav = await favouriteRepository.toggleFavourite(item, type);
    return { item, type, isNowFav };
  }
);

const favouriteSlice = createSlice({
  name: 'favourite',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(syncFavourites.pending, (state) => {
        state.loading = true;
      })
      .addCase(syncFavourites.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.ids = {
          audio: action.payload.audio.map(i => i.id),
          ebook: action.payload.ebook.map(i => i.id),
          gallery: action.payload.gallery.map(i => i.id),
        };
      })
      .addCase(toggleFavourite.fulfilled, (state, action) => {
        const { item, type, isNowFav } = action.payload;
        if (isNowFav) {
          state.ids[type].push(item.id);
          state.items[type].unshift(item); // Add to top
        } else {
          state.ids[type] = state.ids[type].filter(id => id !== item.id);
          state.items[type] = state.items[type].filter(i => i.id !== item.id);
        }
      });
  },
});

export default favouriteSlice.reducer;
