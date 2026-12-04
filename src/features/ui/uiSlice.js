import { createSlice } from "@reduxjs/toolkit";

const savedTheme = localStorage.getItem("twiga-theme");

const initialState = {
  theme: savedTheme || "light",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,

  reducers: {
    themeToggled(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
    },
  },
});

export const { themeToggled } = uiSlice.actions;

export default uiSlice.reducer;
