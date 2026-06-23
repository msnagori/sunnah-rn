import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { ebookRepository } from '@/repositories/EbookRepository';
import { EbookCategory } from '@/types/media';

interface EbookState {
  data: EbookCategory[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
}

const initialState: EbookState = {
  data: [],
  loading: false,
  refreshing: false,
  error: null,
  page: 1,
  hasMore: true,
};

export const fetchEbookCategories = createAsyncThunk(
  'ebook/fetchEbookCategories',
  async ({ page, search }: { page: number; search: string }, { rejectWithValue }) => {
    try {
      const result = await ebookRepository.getCategories(page, 20, search);
      return result;
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching ebook categories');
    }
  }
);

const ebookSlice = createSlice({
  name: 'ebook',
  initialState,
  reducers: {
    resetEbookState: (state) => {
      // Retain existing data to prevent empty state flash during debounced search
      state.page = 1;
      state.hasMore = true;
      state.error = null;
    },
    setEbookRefreshing: (state, action: PayloadAction<boolean>) => {
      state.refreshing = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEbookCategories.pending, (state, action) => {
        if (action.meta.arg.page === 1 && !state.refreshing) {
          state.loading = true;
        }
        state.error = null;
      })
      .addCase(fetchEbookCategories.fulfilled, (state, action) => {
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
      .addCase(fetchEbookCategories.rejected, (state, action) => {
        state.loading = false;
        state.refreshing = false;
        state.error = action.payload as string;
        state.hasMore = false; // Stop further re-attempts on failure
      });
  },
});

export const { resetEbookState, setEbookRefreshing } = ebookSlice.actions;
export default ebookSlice.reducer;
