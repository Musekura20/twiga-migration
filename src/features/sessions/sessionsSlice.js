import { createSlice } from "@reduxjs/toolkit";
import { timerStopped } from "../timer/timerSlice";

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
});

export default sessionsSlice.reducer;