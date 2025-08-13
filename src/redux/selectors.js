import { createSelector } from 'reselect';

const selectTasks = state => state.tasks;
const selectFilter = state => state.filter;

export const selectFilteredTasks = createSelector(
  [selectTasks, selectFilter],
  (tasks, filter) => {
    switch(filter) {
      case 'done': return tasks.filter(t => t.isDone);
      case 'pending': return tasks.filter(t => !t.isDone);
      default: return tasks;
    }
  }
);