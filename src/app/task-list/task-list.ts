import { Component, input, output, signal } from '@angular/core';
import { FilterStatus, Task } from '../app';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
})
export class TaskList {
  public tasks = input<Task[]>();
  public filter = input<FilterStatus>();

  public taskCompleted = output<string>();
  public taskDeleted = output<string>();
  public taskCreate = output<string>();

  public isAddingNewTask = signal<boolean>(false);

  onTaskCreate(taskMessage: string): void {
    if (taskMessage.length < 1) {
      return;
    }
    this.taskCreate.emit(taskMessage.trim());
    this.isAddingNewTask.set(false);
  }
}
