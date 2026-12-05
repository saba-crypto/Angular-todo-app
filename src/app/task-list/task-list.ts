import { Component, input, output } from '@angular/core';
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

  public taskCompleted = output();
  public taskDeleted = output();
}
