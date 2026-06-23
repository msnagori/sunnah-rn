import { ApiMethods } from '@/services/api/ApiMethods';
import { SunnahDetail } from '@/types/sunnah';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { backgroundPreloadService } from '@/services/BackgroundPreloadService';

interface SunnahDetailState {
  data: SunnahDetail | null;
  loading: boolean;
  error: string | null;
  currentRequestId?: string;
}

const initialState: SunnahDetailState = {
  data: null,
  loading: false,
  error: null,
  currentRequestId: undefined,
};

export const fetchSunnahDetail = createAsyncThunk(
  'sunnahDetail/fetchSunnahDetail',
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await ApiMethods.getSunnahDetail(id);
      if (response.status) {
        if (response.data && response.data.points && response.data.points.length > 0) {
          backgroundPreloadService.addSunnahPointsToQueue(response.data.points);
        }
        return response.data;
      }
      return rejectWithValue(response.message || 'Failed to fetch sunnah detail');
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred');
    }
  }
);

const sunnahDetailSlice = createSlice({
  name: 'sunnahDetail',
  initialState,
  reducers: {
    clearSunnahDetail: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
    updateSunnahPointDownloadStatus: (state, action: PayloadAction<{ id: string; localPath: string }>) => {
      if (state.data) {
        const point = state.data.points.find(p => p.id === action.payload.id);
        if (point) {
          point.localPath = action.payload.localPath;
        }
      }
    },
    setSunnahDetail: (state, action: PayloadAction<SunnahDetail>) => {
      state.data = action.payload;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSunnahDetail.pending, (state, action) => {
        state.currentRequestId = action.meta.requestId;
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSunnahDetail.fulfilled, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchSunnahDetail.rejected, (state, action) => {
        if (state.currentRequestId !== action.meta.requestId) return;
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSunnahDetail, updateSunnahPointDownloadStatus, setSunnahDetail } = sunnahDetailSlice.actions;
export default sunnahDetailSlice.reducer;
