import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  profile: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserProfile: (state, action) => {
      state.profile = action.payload;
      state.loading = false;
      state.error = null;
    },

    setUserLoading: (state) => {
      state.loading = true;
    },

    setUserError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },

    clearUserProfile: (state) => {
      state.profile = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  setUserProfile,
  setUserLoading,
  setUserError,
  clearUserProfile,
} = userSlice.actions;

// 🔥 THIS LINE IS REQUIRED
export default userSlice.reducer;
