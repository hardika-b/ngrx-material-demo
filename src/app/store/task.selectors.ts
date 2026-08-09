import { createFeatureSelector, createSelector } from '@ngrx/store';
import { TaskState } from './task.reducer';

// 'tasks' must match the key used in StoreModule.forRoot({ tasks: taskReducer })
export const selectTaskState = createFeatureSelector<TaskState>('tasks');

export const selectAllTasks = createSelector(
  selectTaskState,
  (state) => state.tasks
);

export const selectLoading = createSelector(
  selectTaskState,
  (state) => state.loading
);

export const selectCompletedCount = createSelector(
  selectAllTasks,
  (tasks) => tasks.filter((t) => t.done).length
);
