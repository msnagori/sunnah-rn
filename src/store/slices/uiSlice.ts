import { createSlice } from '@reduxjs/toolkit';

interface UiState {
  developmentAlertVisible: boolean;
}

const initialState: UiState = {
  developmentAlertVisible: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    showDevelopmentAlert: (state) => {
      state.developmentAlertVisible = true;
    },
    hideDevelopmentAlert: (state) => {
      state.developmentAlertVisible = false;
    },
  },
});

export const { showDevelopmentAlert, hideDevelopmentAlert } = uiSlice.actions;
export default uiSlice.reducer;
