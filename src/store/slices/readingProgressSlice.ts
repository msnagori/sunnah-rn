import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ReadingProgressState {
  progress: { [fileUrl: string]: number };
}

const initialState: ReadingProgressState = {
  progress: {},
};

const readingProgressSlice = createSlice({
  name: 'readingProgress',
  initialState,
  reducers: {
    updateProgress: (state, action: PayloadAction<{ fileUrl: string; page: number }>) => {
      const { fileUrl, page } = action.payload;
      if (fileUrl) {
        state.progress[fileUrl] = page;
      }
    },
    clearProgress: (state, action: PayloadAction<string>) => {
      delete state.progress[action.payload];
    },
  },
});

export const { updateProgress, clearProgress } = readingProgressSlice.actions;
export default readingProgressSlice.reducer;
