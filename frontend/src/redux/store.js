import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import { tmdbApi } from './tmdbApi';

const store = configureStore({
  reducer: {
    auth: authReducer,
    [tmdbApi.reducerPath]: tmdbApi.reducer,
    // user: userReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tmdbApi.middleware),
});

export default store;
