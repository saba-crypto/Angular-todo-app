import { Component, computed, effect, signal } from '@angular/core';
import { TaskList } from './task-list/task-list';

export type FilterStatus = 'active' | 'completed' | 'all';

export interface Task {
  id: number;
  message: string;
  status: 'active' | 'completed';
}

@Component({
  selector: 'app-root',
  imports: [TaskList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('signals');
  public tasks = signal<Task[]>([
    {
      id: 1,
      message: 'do homework',
      status: 'active',
    },
    {
      id: 2,
      message: 'play tf2',
      status: 'completed',
    },
  ]);
  public filter = signal<FilterStatus>('all');
  public searchTerm = signal<string>('');

  public filteredTasks = computed<Task[]>(() => {
    return this.tasks().filter((task) => {
      return task.status === this.filter() && task.message.includes(this.searchTerm());
    });
  });
  public completedCount = computed<number>(() => {
    let totalCount = 0;
    this.tasks().forEach((task) => {
      if (task.status === 'completed') {
        totalCount++;
      }
    });
    return totalCount;
  });
  public activeCount = computed<number>(() => {
    let totalCount = 0;
    this.tasks().forEach((task) => {
      if (task.status === 'active') {
        totalCount++;
      }
    });
    return totalCount;
  });
  public completionPercentage = computed(() => {
    const total = this.tasks().length;
    if (total === 0) return 0;

    return Math.round((this.completedCount() / total) * 100);
  });

  constructor() {
    effect(() => {
      localStorage.setItem('tasks', JSON.stringify(this.tasks()));
      console.log(this.tasks());
    });
  }

  onTaskComplete(id: number) {
    this.tasks.update((tasks) => {
      return tasks.map((task) => {
        if (task.id === id) {
          task.status = 'completed';
        }
        return task;
      });
    });
  }

  onTaskDelete(id: number) {
    this.tasks.update((tasks) => {
      return tasks.filter((task) => {
        return task.id !== id;
      });
    });
  }
}
