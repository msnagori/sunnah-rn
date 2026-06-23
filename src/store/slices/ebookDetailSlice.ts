import { ebookRepository } from '@/repositories/EbookRepository';
import { EbookDetail } from '@/types/media';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface EbookDetailState {
  data: EbookDetail | null;
  loading: boolean;
  error: string | null;
}

const initialState: EbookDetailState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchEbookDetail = createAsyncThunk(
  'ebookDetail/fetchEbookDetail',
  async (id: string, { rejectWithValue }) => {
    try {
      const ebook = await ebookRepository.getEbookById(id);
      if (ebook) {
        return ebook;
      }
      return rejectWithValue('Ebook detail not found');
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching ebook detail');
    }
  }
);

const ebookDetailSlice = createSlice({
  name: 'ebookDetail',
  initialState,
  reducers: {
    clearEbookDetail: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEbookDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEbookDetail.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchEbookDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearEbookDetail } = ebookDetailSlice.actions;
export default ebookDetailSlice.reducer;
