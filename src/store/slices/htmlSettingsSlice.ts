import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface HtmlSettingsState {
  fontSizeIndex: number; // 0: Small, 1: Medium, 2: Large
  themeIndex: number;    // 0: Light, 1: Dark
}

const initialState: HtmlSettingsState = {
  fontSizeIndex: 1, // Default to Medium
  themeIndex: 0,    // Default to Light
};

const htmlSettingsSlice = createSlice({
  name: 'htmlSettings',
  initialState,
  reducers: {
    setFontSizeIndex: (state, action: PayloadAction<number>) => {
      state.fontSizeIndex = action.payload;
    },
    setThemeIndex: (state, action: PayloadAction<number>) => {
      state.themeIndex = action.payload;
    },
  },
});

export const { setFontSizeIndex, setThemeIndex } = htmlSettingsSlice.actions;
export default htmlSettingsSlice.reducer;
