import { audioRepository } from '@/repositories/AudioRepository';
import { AudioItem } from '@/types/media';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

interface AudioDetailState {
  data: AudioItem | null;
  loading: boolean;
  error: string | null;
}

const initialState: AudioDetailState = {
  data: null,
  loading: false,
  error: null,
};

export const fetchAudioDetail = createAsyncThunk(
  'audioDetail/fetchAudioDetail',
  async (id: string, { rejectWithValue }) => {
    try {
      const audio = await audioRepository.getAudioById(id);
      if (audio) {
        return audio;
      }
      return rejectWithValue('Audio detail not found');
    } catch (error: any) {
      return rejectWithValue(error.message || 'An error occurred while fetching audio detail');
    }
  }
);

const audioDetailSlice = createSlice({
  name: 'audioDetail',
  initialState,
  reducers: {
    clearAudioDetail: (state) => {
      state.data = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAudioDetail.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAudioDetail.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchAudioDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearAudioDetail } = audioDetailSlice.actions;
export default audioDetailSlice.reducer;
