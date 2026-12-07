import { Component, input } from '@angular/core';

@Component({
  selector: 'app-task-stats',
  imports: [],
  templateUrl: './task-stats.html',
  styleUrl: './task-stats.css',
})
export class TaskStats {
  public totalCount = input();
  public activeCount = input();
  public completedCount = input();
  public completionPercentage = input();
}
