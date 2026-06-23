import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ebookRepository } from '@/repositories/EbookRepository';
import { EbookDetail } from '@/types/media';
import { backgroundPreloadService } from '@/services/BackgroundPreloadService';

interface EbookItemState {
  data: EbookDetail[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
  currentRequestId?: string;
}

const initialState: EbookItemState = {
  data: [],
  loading: false,
  refreshing: false,
  error: null,
  page: 1,
  hasMore: true,
  currentRequestId: undefined,
};

export const fetchEbooks = createAsyncThunk(
  'ebookItem/fetchEbooks',
  async ({ page, search, categoryId }: { page: number; search: string; categoryId?: string }, { rejectWithValue, dispatch }) => {
    try {
      // If we have a categoryId, fetch for that category, otherwise return empty or handle as needed
      const result = categoryId 
        ? await ebookRepository.getEbooksByCategory(categoryId, page, 20, search, (localData) => {
            dispatch(ebookItemSlice.actions.setLocalData({ ...localData, isSearch: !!search }));
          })
        : { items: [], hasMore: false };
        
      if (result.items && result.items.length > 0) {
        backgroundPreloadService.addEbooksToQueue(result.items);
      }
        
      return result;
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching ebooks');
    }
  }
);

const ebookItemSlice = createSlice({
  name: 'ebookItem',
  initialState,
  reducers: {
    resetEbookItemState: (state) => {
      // Retain existing data to prevent empty state flash during debounced search
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    clearEbookData: (state) => {
      state.data = [];
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    setLocalData: (state, action: PayloadAction<{ items: EbookDetail[]; hasMore: boolean; isSearch?: boolean }>) => {
      state.data = action.payload.items;
      state.hasMore = action.payload.hasMore;
      if (!action.payload.isSearch) {
        state.loading = false;
      }
    },
    setEbookItemRefreshing: (state, action: PayloadAction<boolean>) => {
      state.refreshing = action.payload;
    },
    updateEbookDownloadStatus: (state, action: PayloadAction<{ id: string; localPath: string }>) => {
      const item = state.data.find(i => i.id === action.payload.id);
      if (item) {
        item.localPath = action.payload.localPath;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEbooks.pending, (state, action) => {
        state.currentRequestId = action.meta.requestId;
        if (action.meta.arg.page === 1 && !state.refreshing) {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchEbooks.fulfilled, (state, action) => {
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
      .addCase(fetchEbooks.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.refreshing = false;
        state.error = action.payload as string;
        state.hasMore = false; 
      });
  },
});

export const { resetEbookItemState, clearEbookData, setEbookItemRefreshing, updateEbookDownloadStatus } = ebookItemSlice.actions;
export default ebookItemSlice.reducer;
