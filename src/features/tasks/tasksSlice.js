import { createSlice, nanoid } from "@reduxjs/toolkit";
import { loggedOut } from "../auth/authSlice";
const initialState = {
  items: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,

  reducers: {
    taskAdded: {
      reducer(state, action) {
        state.items.push(action.payload);
      },

      prepare({ title, subjectId, dueDate }) {
        return {
          payload: {
            id: nanoid(),
            title,
            subjectId,
            dueDate,
            done: false,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },

    taskToggled(state, action) {
      const task = state.items.find(
        (task) => task.id === action.payload
      );

      if (task) {
        task.done = !task.done;
      }
    },

    taskDeleted(state, action) {
      state.items = state.items.filter(
        (task) => task.id !== action.payload
      );
    },
  },
  extraReducers: (builder) => {
  builder.addCase(loggedOut, () => initialState);
},
});

export const {
  taskAdded,
  taskToggled,
  taskDeleted,
} = tasksSlice.actions;

export default tasksSlice.reducer;