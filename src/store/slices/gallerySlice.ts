import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { galleryRepository } from '@/repositories/GalleryRepository';
import { GalleryItem } from '@/types/media';

interface GalleryState {
  data: GalleryItem[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}

const initialState: GalleryState = {
  data: [],
  loading: false,
  refreshing: false,
  error: null,
  page: 1,
  hasMore: true,
};

export const fetchGalleryCategories = createAsyncThunk(
  'gallery/fetchGalleryCategories',
  async ({ page, search }: { page: number; search: string }, { rejectWithValue }) => {
    try {
      const result = await galleryRepository.getCategories(page, 20, search);
      return result;
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching gallery categories');
    }
  }
);

const gallerySlice = createSlice({
  name: 'gallery',
  initialState,
  reducers: {
    resetGalleryState: (state) => {
      // Retain existing data to prevent empty state flash during debounced search
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    setGalleryRefreshing: (state, action: PayloadAction<boolean>) => {
      state.refreshing = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGalleryCategories.pending, (state, action) => {
        if (action.meta.arg.page === 1 && !state.refreshing) {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchGalleryCategories.fulfilled, (state, action) => {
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
      .addCase(fetchGalleryCategories.rejected, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.error = action.payload as string;
        state.hasMore = false; // Stop further re-attempts on failure
      });
  },
});

export const { resetGalleryState, setGalleryRefreshing } = gallerySlice.actions;
export default gallerySlice.reducer;
