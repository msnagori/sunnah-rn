import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { 
  persistStore, 
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

import playerReducer from './playerSlice';
import uiReducer from './slices/uiSlice';
import audioReducer from './slices/audioSlice';
import ebookReducer from './slices/ebookSlice';
import galleryReducer from './slices/gallerySlice';
import sunnahDetailReducer from './slices/sunnahDetailSlice';
import audioDetailReducer from './slices/audioDetailSlice';
import ebookDetailReducer from './slices/ebookDetailSlice';
import galleryDetailReducer from './slices/galleryDetailSlice';
import ebookItemReducer from './slices/ebookItemSlice';
import audioItemReducer from './slices/audioItemSlice';
import languageReducer from './slices/languageSlice';
import readingProgressReducer from './slices/readingProgressSlice';
import htmlSettingsReducer from './slices/htmlSettingsSlice';
import favouriteReducer from './slices/favouriteSlice';
import galleryItemReducer from './slices/galleryItemSlice';

const rootReducer = combineReducers({
  player: playerReducer,
  ui: uiReducer,
  audio: audioReducer,
  ebook: ebookReducer,
  gallery: galleryReducer,
  sunnahDetail: sunnahDetailReducer,
  audioDetail: audioDetailReducer,
  ebookDetail: ebookDetailReducer,
  galleryDetail: galleryDetailReducer,
  ebookItem: ebookItemReducer,
  audioItem: audioItemReducer,
  language: languageReducer,
  readingProgress: readingProgressReducer,
  htmlSettings: htmlSettingsReducer,
  favourite: favouriteReducer,
  galleryItem: galleryItemReducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['readingProgress', 'language', 'htmlSettings', 'favourite'], // Persist these specific slices
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
