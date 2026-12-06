import { createSlice, nanoid } from "@reduxjs/toolkit";
import { loggedOut } from "../auth/authSlice";

const initialState = {
  items: [
    { id: "math", name: "Mathematics" },
    { id: "english", name: "English" },
    { id: "science", name: "Science" },
  ],
};

const subjectsSlice = createSlice({
  name: "subjects",
  initialState,

  reducers: {
    subjectAdded: {
      reducer(state, action) {
        state.items.push(action.payload);
      },

      prepare(name) {
        return {
          payload: {
            id: nanoid(),
            name,
          },
        };
      },
    },
  },
  extraReducers: (builder) => {
  builder.addCase(loggedOut, () => initialState);
},
});

export const { subjectAdded } = subjectsSlice.actions;

export default subjectsSlice.reducer;