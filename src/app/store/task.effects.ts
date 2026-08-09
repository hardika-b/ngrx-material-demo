import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { delay, map, mergeMap } from 'rxjs/operators';
import * as TaskActions from './task.actions';
import { Task } from './task.model';

// In a real app these would be HttpClient calls to a backend.
// Here we simulate network latency with delay() so the effect pattern is real,
// without needing a live API — swap the `of(...)` for `this.http.get(...)` later.
@Injectable()
export class TaskEffects {
  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.loadTasks),
      mergeMap(() =>
        of<Task[]>([
          { id: 1, title: 'Learn NgRx actions & reducers', done: true },
          { id: 2, title: 'Learn NgRx effects', done: false },
          { id: 3, title: 'Wire up Angular Material dialog', done: false },
        ]).pipe(
          delay(400), // simulated network latency
          map((tasks) => TaskActions.loadTasksSuccess({ tasks }))
        )
      )
    )
  );

  addTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.addTask),
      mergeMap(({ title }) =>
        of<Task>({ id: Date.now(), title, done: false }).pipe(
          delay(300),
          map((task) => TaskActions.addTaskSuccess({ task }))
        )
      )
    )
  );

  constructor(private actions$: Actions) {}
}
