import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

import { Task } from '../store/task.model';
import * as TaskActions from '../store/task.actions';
import { selectAllTasks, selectCompletedCount, selectLoading } from '../store/task.selectors';
import { TaskDialogComponent } from '../task-dialog/task-dialog.component';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
})
export class TaskListComponent implements OnInit {
  tasks$: Observable<Task[]> = this.store.select(selectAllTasks);
  completedCount$: Observable<number> = this.store.select(selectCompletedCount);
  loading$: Observable<boolean> = this.store.select(selectLoading);

  displayedColumns = ['done', 'title', 'actions'];

  constructor(
    private store: Store,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    // Kicks off TaskEffects.loadTasks$
    this.store.dispatch(TaskActions.loadTasks());
  }

  openAddDialog(): void {
    const ref = this.dialog.open(TaskDialogComponent, { width: '400px' });
    ref.afterClosed().subscribe((title?: string) => {
      if (title) {
        this.store.dispatch(TaskActions.addTask({ title }));
        this.snackBar.open('Task added', 'Dismiss', { duration: 2000 });
      }
    });
  }

  toggle(id: number): void {
    this.store.dispatch(TaskActions.toggleTask({ id }));
  }

  remove(id: number): void {
    this.store.dispatch(TaskActions.deleteTask({ id }));
    this.snackBar.open('Task deleted', 'Dismiss', { duration: 2000 });
  }
}
