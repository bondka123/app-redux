import { createSlice } from '@reduxjs/toolkit';
import { v4 as uuidv4 } from 'uuid';

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: {
    list: [],
    filter: 'all' // all, done, not_done
  },
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: uuidv4(),
        description: action.payload,
        isDone: false
      };
      state.list.push(newTask);
    },
    toggleDone: (state, action) => {
      const task = state.list.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask: (state, action) => {
      const { id, newDesc } = action.payload;
      const task = state.list.find(t => t.id === id);
      if (task) task.description = newDesc;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { addTask, toggleDone, editTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
