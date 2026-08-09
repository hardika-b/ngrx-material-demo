import { createAction, props } from '@ngrx/store';
import { Task } from './task.model';

// Triggered by the component — the "request" actions
export const loadTasks = createAction('[Task List] Load Tasks');
export const addTask = createAction('[Task Dialog] Add Task', props<{ title: string }>());
export const toggleTask = createAction('[Task List] Toggle Task', props<{ id: number }>());
export const deleteTask = createAction('[Task List] Delete Task', props<{ id: number }>());

// Triggered by the Effect once the "backend" responds — the "success" actions
export const loadTasksSuccess = createAction('[Task API] Load Tasks Success', props<{ tasks: Task[] }>());
export const addTaskSuccess = createAction('[Task API] Add Task Success', props<{ task: Task }>());
