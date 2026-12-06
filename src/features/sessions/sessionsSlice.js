import { createSlice } from "@reduxjs/toolkit";
import { timerStopped } from "../timer/timerSlice";
import { loggedOut } from "../auth/authSlice";

const initialState = {
  items: [],
};

const sessionsSlice = createSlice({
  name: "sessions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(timerStopped, (state, action) => {
      const session = action.payload;

      if (session.durationSeconds > 0) {
        state.items.push(session);
      }
    });
  },

  extraReducers: (builder) => {
  builder
    .addCase(timerStopped, (state, action) => {
      const session = action.payload;

      if (session.durationSeconds > 0) {
        state.items.push(session);
      }
    })
    .addCase(loggedOut, () => initialState);
},
});

export default sessionsSlice.reducer;