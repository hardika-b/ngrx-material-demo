import { Component } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-task-dialog',
  templateUrl: './task-dialog.component.html',
})
export class TaskDialogComponent {
  titleControl = new FormControl('', [Validators.required, Validators.minLength(3)]);

  constructor(private dialogRef: MatDialogRef<TaskDialogComponent>) {}

  save(): void {
    if (this.titleControl.invalid) {
      this.titleControl.markAsTouched();
      return;
    }
    this.dialogRef.close(this.titleControl.value);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}
