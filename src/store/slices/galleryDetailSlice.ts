import { galleryRepository } from '@/repositories/GalleryRepository';
import { GalleryItem } from '@/types/media';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface GalleryDetailState {
  data: GalleryItem | null;
  loading: boolean;
  error: string | null;
}

const initialState: GalleryDetailState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchGalleryDetail = createAsyncThunk(
  'galleryDetail/fetchGalleryDetail',
  async (id: string, { rejectWithValue }) => {
    try {
      const item = await galleryRepository.getGalleryItemById(id);
      if (item) {
        return item;
      }
      return rejectWithValue('Gallery item not found');
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching gallery detail');
    }
  }
);

const galleryDetailSlice = createSlice({
  name: 'galleryDetail',
  initialState,
  reducers: {
    clearGalleryDetail: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
    updateGalleryDownloadStatus: (state, action: { payload: { id: string, localPath: string } }) => {
      if (state.data && state.data.id === action.payload.id) {
        state.data.localPath = action.payload.localPath;
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGalleryDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchGalleryDetail.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchGalleryDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearGalleryDetail } = galleryDetailSlice.actions;
export default galleryDetailSlice.reducer;
