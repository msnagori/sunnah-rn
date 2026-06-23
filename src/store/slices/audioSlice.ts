import { audioRepository } from '@/repositories/AudioRepository';
import { AudioCategory } from '@/types/media';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AudioState {
  data: AudioCategory[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}

const initialState: AudioState = {
  data: [],
  loading: false,
  refreshing: false,
  error: null,
  page: 1,
  hasMore: true,
};

export const fetchAudioCategories = createAsyncThunk(
  'audio/fetchAudioCategories',
  async ({ page, search }: { page: number; search: string; }, { rejectWithValue }) => {
    try {
      // Switch to Repository for Offline Support
      const result = await audioRepository.getCategories(page, 20, search);
      
      return result;
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching from local storage');
    }
  }
);

const audioSlice = createSlice({
  name: 'audio',
  initialState,
  reducers: {
    resetAudioState: (state) => {
      // Retain existing data to prevent empty state flash during debounced search
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    setAudioRefreshing: (state, action: PayloadAction<boolean>) => {
      state.refreshing = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAudioCategories.pending, (state, action) => {
        if (action.meta.arg.page === 1 && !state.refreshing) {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchAudioCategories.fulfilled, (state, action) => {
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
      .addCase(fetchAudioCategories.rejected, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.error = action.payload as string;
        state.hasMore = false; // Stop further re-attempts on failure
      });
  },
});

export const { resetAudioState, setAudioRefreshing } = audioSlice.actions;
export default audioSlice.reducer;
