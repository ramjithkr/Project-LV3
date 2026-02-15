import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  admin: null,
  isAdmin: false,
};

const adminSlice = createSlice({
  name: "admin",
  initialState,
  reducers: {
    adminLoginSuccess: (state, action) => {
      state.admin = action.payload;
      state.isAdmin = true;
    },
    adminLogout: (state) => {
      state.admin = null;
      state.isAdmin = false;
    },
  },
});

export const { adminLoginSuccess, adminLogout } = adminSlice.actions;

// ✅ THIS LINE WAS MISSING
export default adminSlice.reducer;
