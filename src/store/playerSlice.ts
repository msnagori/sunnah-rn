import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Track {
  id: string;
  title: string;
  artist: string;
  description?: string;
  durationString: string;
  fileUrl?: string;
  localPath?: string;
  source?: 'audio' | 'sunnah';
}

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  isVisible: boolean;
  isExpanded: boolean;
}

const initialState: PlayerState = {
  currentTrack: null,
  isPlaying: false,
  isVisible: false,
  isExpanded: false,
};

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    playTrack: (state, action: PayloadAction<Track>) => {
      state.currentTrack = action.payload;
      state.isPlaying = true;
      state.isVisible = true;
      state.isExpanded = true; // Open fullscreen immediately
    },
    togglePlayPause: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    pauseTrack: (state) => {
      state.isPlaying = false;
    },
    expandPlayer: (state) => {
      state.isExpanded = true;
    },
    collapsePlayer: (state) => {
      state.isExpanded = false;
    },
    closePlayer: (state) => {
      state.isVisible = false;
      state.isPlaying = false;
      state.isExpanded = false;
    },
    updateCurrentTrackLocalPath: (state, action: PayloadAction<string>) => {
      if (state.currentTrack) {
        state.currentTrack.localPath = action.payload;
      }
    },
  },
});

export const { playTrack, togglePlayPause, pauseTrack, expandPlayer, collapsePlayer, closePlayer, updateCurrentTrackLocalPath } = playerSlice.actions;
export default playerSlice.reducer;
