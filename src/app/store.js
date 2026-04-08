import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../features/tasks/taskSlice";
import { loadState, saveState } from "../utils/persist";

const persisted = loadState();

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
  preloadedState: persisted,
});

// Persist only the `tasks` slice on changes.
store.subscribe(() => {
  try {
    const state = store.getState();
    saveState({ tasks: state.tasks });
  } catch (err) {
    // saveState already logs warnings; no-op here
  }
});