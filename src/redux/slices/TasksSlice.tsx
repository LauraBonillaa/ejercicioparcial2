import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Task } from "../../types/TaskTypes";
import type { InitialState } from "../../types/TasksSliceTypes";

const initialState: InitialState = {
  tasks: [],
};

export const TaskSlice = createSlice({
  name: "Tasks",
  initialState,
  reducers: {
    saveTasks: (state, action: PayloadAction<Task>) => {
      state.tasks = [...state.tasks, action.payload];
    },
    deleteTask: (state, action: PayloadAction<number>) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    editTask: (state, action: PayloadAction<Task>) => {
      state.tasks = state.tasks.map((task) =>
        task.id === action.payload.id ? action.payload : task
      );
    },
  },
});

// eslint-disable-next-line react-refresh/only-export-components
export const { saveTasks, deleteTask, editTask } = TaskSlice.actions;

export default TaskSlice.reducer;
