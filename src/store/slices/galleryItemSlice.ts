import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { galleryRepository } from '@/repositories/GalleryRepository';
import { GalleryItem } from '@/types/media';

interface GalleryItemState {
  data: GalleryItem[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
  currentRequestId?: string;
}

const initialState: GalleryItemState = {
  data: [],
  loading: false,
  refreshing: false,
  error: null,
  page: 1,
  hasMore: true,
  currentRequestId: undefined,
};

export const fetchGalleryByCategory = createAsyncThunk(
  'galleryItem/fetchGalleryByCategory',
  async ({ categoryId, page, search }: { categoryId: string; page: number; search: string }, { rejectWithValue, dispatch }) => {
    try {
      const result = await galleryRepository.getGalleryItems(page, 20, search, categoryId, (localData) => {
        dispatch(galleryItemSlice.actions.setLocalData({ ...localData, isSearch: !!search }));
      });
      return result;
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching category gallery items');
    }
  }
);

const galleryItemSlice = createSlice({
  name: 'galleryItem',
  initialState,
  reducers: {
    resetGalleryItemState: (state) => {
      // Retain existing data to prevent empty state flash during debounced search
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    clearGalleryData: (state) => {
      state.data = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    setLocalData: (state, action: PayloadAction<{ items: GalleryItem[]; hasMore: boolean; isSearch?: boolean }>) => {
      state.data = action.payload.items;
      state.hasMore = action.payload.hasMore;
      if (!action.payload.isSearch) {
        state.loading = false;
      }
    },
    setGalleryItemRefreshing: (state, action: PayloadAction<boolean>) => {
      state.refreshing = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGalleryByCategory.pending, (state, action) => {
        state.currentRequestId = action.meta.requestId;
        if (action.meta.arg.page === 1 && !state.refreshing) {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchGalleryByCategory.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        const { items: results, hasMore } = action.payload;
        if (action.meta.arg.page === 1) {
          state.data = results;
        } else {
          // Deduplicate by ID
          const combined = [...state.data, ...results];
          const uniqueItems = Array.from(
            new Map(combined.map(item => [item.id, item])).values()
          );
          state.data = uniqueItems;
        }
        state.loading = false;
        state.refreshing = false;
        state.page = action.meta.arg.page;
        state.hasMore = hasMore; 
      })
      .addCase(fetchGalleryByCategory.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.refreshing = false;
        state.error = action.payload as string;
        state.hasMore = false; 
      });
  },
});

export const { resetGalleryItemState, clearGalleryData, setGalleryItemRefreshing } = galleryItemSlice.actions;
export default galleryItemSlice.reducer;
