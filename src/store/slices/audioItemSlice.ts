import { audioRepository } from '@/repositories/AudioRepository';
import { AudioItem } from '@/types/media';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { backgroundPreloadService } from '@/services/BackgroundPreloadService';

interface AudioItemState {
  data: AudioItem[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
  currentRequestId?: string;
}

const initialState: AudioItemState = {
  data: [],
  loading: false,
  refreshing: false,
  error: null,
  page: 1,
  hasMore: true,
  currentRequestId: undefined,
};

export const fetchAudioByCategory = createAsyncThunk(
  'audioItem/fetchAudioByCategory',
  async ({ categoryId, page, search }: { categoryId: string; page: number; search: string }, { rejectWithValue, dispatch }) => {
    try {
      const result = await audioRepository.getAudiosByCategory(categoryId, page, 20, search, (localData) => {
        dispatch(audioItemSlice.actions.setLocalData({ ...localData, isSearch: !!search }));
      });
      
      if (result.items && result.items.length > 0) {
        backgroundPreloadService.addAudiosToQueue(result.items);
      }
      
      return result;
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching category audios');
    }
  }
);

const audioItemSlice = createSlice({
  name: 'audioItem',
  initialState,
  reducers: {
    resetAudioItemState: (state) => {
      // Retain existing data to prevent empty state flash during debounced search
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    clearAudioData: (state) => {
      state.data = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    setLocalData: (state, action: PayloadAction<{ items: any[]; hasMore: boolean; isSearch?: boolean }>) => {
      state.data = action.payload.items;
      state.hasMore = action.payload.hasMore;
      if (!action.payload.isSearch) {
        state.loading = false;
      }
    },
    setAudioItemRefreshing: (state, action: PayloadAction<boolean>) => {
      state.refreshing = action.payload;
    },
    updateAudioDownloadStatus: (state, action: PayloadAction<{ id: string; localPath: string }>) => {
      const item = state.data.find(i => i.id === action.payload.id);
      if (item) {
        item.localPath = action.payload.localPath;
        // In the UI we check !!item.localPath or item.isDownloaded
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAudioByCategory.pending, (state, action) => {
        state.currentRequestId = action.meta.requestId;
        if (action.meta.arg.page === 1 && !state.refreshing) {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchAudioByCategory.fulfilled, (state, action) => {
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
      .addCase(fetchAudioByCategory.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.refreshing = false;
        state.error = action.payload as string;
        state.hasMore = false; 
      });
  },
});

export const { resetAudioItemState, clearAudioData, setAudioItemRefreshing, updateAudioDownloadStatus } = audioItemSlice.actions;
export default audioItemSlice.reducer;
